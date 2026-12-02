import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { guidePages } from "./guides.mjs";
import { layout, siteIsIndexable } from "./layout.mjs";
import {
  availableOnMobile,
  byLicense,
  canLink,
  hostOf,
  licenseCell,
  licenseNo,
  outboundUrl,
  tagsFor,
} from "./operators.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const site = JSON.parse(readFileSync(join(root, "data/site.json"), "utf8"));
const operators = JSON.parse(readFileSync(join(root, "data/operators.json"), "utf8"));

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function assertOperators(list) {
  const slugs = new Set();
  for (const op of list) {
    if (!op.slug || slugs.has(op.slug)) throw new Error(`Slug invalide ou dupliqué : ${op.slug}`);
    slugs.add(op.slug);
    for (const key of ["brand", "entity", "summary", "sportsStatus", "turfStatus", "pokerStatus"]) {
      if (!op[key]) throw new Error(`${op.slug} : champ manquant ${key}`);
    }
    if (!Array.isArray(op.modalities)) throw new Error(`${op.slug} sans liste de modalités`);
    const official = String(op.officialUrl || "");
    const affiliate = String(op.affiliateUrl || "");

    if (official && !hostOf(official).endsWith(".fr")) {
      throw new Error(`${op.slug} : le domaine officiel doit obligatoirement être un domaine en .fr agréé ANJ`);
    }

    if (op.rating !== undefined && op.rating !== null && op.rating !== "") {
      if (typeof op.rating !== "number" || !Number.isFinite(op.rating) || op.rating < 0 || op.rating > 5) {
        throw new Error(`${op.slug} : la note doit être un nombre entre 0 et 5`);
      }
    }
    if (op.bonus !== undefined && op.bonus !== null && typeof op.bonus !== "string") {
      throw new Error(`${op.slug} : le bonus doit être une chaîne textuelle`);
    }
    if (affiliate) {
      if (!official) throw new Error(`${op.slug} : lien affilié sans URL officielle`);
      if (hostOf(affiliate) !== hostOf(official)) {
        throw new Error(`${op.slug} : le lien affilié doit pointer sur le même domaine officiel .fr`);
      }
      if (!canLink(op)) throw new Error(`${op.slug} : impossible de créer un lien vers un opérateur suspendu`);
    }
  }
}

function schemaScript(data) {
  if (!data) return "";
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

function crumbs(items) {
  const html = `<p class="crumbs">${items
    .map((item, index) =>
      index === items.length - 1
        ? `<span>${esc(item.label)}</span>`
        : `<a href="${item.href}">${esc(item.label)}</a>`,
    )
    .join(" / ")}</p>`;
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(site.publicUrl && item.href
        ? { item: `${site.publicUrl.replace(/\/$/, "")}${item.href}` }
        : {}),
    })),
  };
  return { html, schema: data };
}

function rows(list) {
  return list
    .map((op) => {
      const tags = tagsFor(op).join(" ");
      return `<tr data-tags="${esc(tags)}" data-mobile="${availableOnMobile(op) ? "true" : "false"}">
        <th scope="row"><a href="/operateurs/${esc(op.slug)}/">${esc(op.brand)}</a></th>
        <td>${esc(op.entity)}</td>
        <td>${licenseCell(op.sportsLicense, op.sportsStatus)}</td>
        <td>${licenseCell(op.turfLicense, op.turfStatus)}</td>
        <td>${licenseCell(op.pokerLicense, op.pokerStatus)}</td>
        <td><a href="/operateurs/${esc(op.slug)}/">Consulter</a></td>
      </tr>`;
    })
    .join("");
}

function table(list, caption, id) {
  return `<div class="table-wrap" data-brand-group>
    <table id="${id}">
      <caption>${caption}</caption>
      <thead>
        <tr>
          <th>Marque</th>
          <th>Société exploitante</th>
          <th>Paris Sportifs</th>
          <th>Paris Hippiques (Turf)</th>
          <th>Poker en Ligne</th>
          <th>Fiche légale</th>
        </tr>
      </thead>
      <tbody>${rows(list)}</tbody>
    </table>
    <p class="filter-empty" hidden>Aucun opérateur ne correspond à ce filtre.</p>
  </div>`;
}

function filters(buttons, tableId) {
  const items = buttons
    .map(
      ([value, label], index) =>
        `<button type="button" data-filter="${value}" aria-pressed="${index === 0 ? "true" : "false"}">${label}</button>`,
    )
    .join("");
  return `<div class="filters" data-filter-group="#${tableId}">${items}</div>`;
}

function ratingStars(rating) {
  if (typeof rating !== "number" || !Number.isFinite(rating) || rating < 0 || rating > 5) return "";
  const pct = ((rating / 5) * 100).toFixed(1);
  const score = Number.isInteger(rating) ? String(rating) : rating.toFixed(1).replace(".", ",");
  return `<div class="brand-card-rating">
          <span class="brand-card-stars" aria-label="Score ${esc(score)} sur 5">
            <span class="stars-meter" aria-hidden="true"><span class="stars-base">★★★★★</span><span class="stars-fill" style="width:${pct}%">★★★★★</span></span>
            <span class="brand-card-score">${esc(score)}/5</span>
          </span>
        </div>`;
}

function brandLogo(op) {
  const custom = String(op.logo || "").trim();
  const src = custom || (existsSync(join(root, "public/logos", `${op.slug}.svg`)) ? `/logos/${op.slug}.svg` : "");
  if (!src) return "";
  return `<img class="brand-card-logo" src="${esc(src)}" alt="${esc(op.brand)}" width="180" height="56" loading="lazy">`;
}

function brandCards(list) {
  return list
    .map((op) => {
      const mobile = availableOnMobile(op) ? "true" : "false";
      const bonus = String(op.bonus || "").trim();
      const logoHtml = brandLogo(op);
      const ratingHtml = ratingStars(op.rating);
      const parts = [];
      if (logoHtml || ratingHtml) {
        parts.push(`<div class="brand-card-top">
          ${[logoHtml, ratingHtml].filter(Boolean).join("\n          ")}
        </div>`);
      }
      if (bonus) {
        parts.push(`<p class="brand-card-bonus">${esc(bonus)}</p>`);
      }
      const visit = canLink(op)
        ? `<a class="button" data-outbound href="${esc(outboundUrl(op))}" rel="${op.affiliateUrl ? "sponsored noopener noreferrer" : "noopener noreferrer"}" target="_blank">Visiter le site officiel</a>`
        : `<a class="button secondary" href="/operateurs/${esc(op.slug)}/">Voir la fiche</a>`;
      parts.push(visit);
      return `<article class="brand-card" data-mobile="${mobile}">
        ${parts.join("\n        ")}
      </article>`;
    })
    .join("");
}

function mobileSheet(list) {
  return `<div id="mobile-sheet" class="mobile-sheet" hidden>
    <div class="mobile-sheet-bar">
      <a class="mobile-brand" href="/">
        <span class="mobile-mark" aria-hidden="true"></span>
        <span><b>Opérateurs</b> Agréés</span>
      </a>
      <button type="button" id="mobile-sheet-close" aria-label="Fermer et afficher le guide">
        <span></span><span></span><span></span>
      </button>
    </div>
    <h2>Opérateurs de jeux d'argent agréés en France</h2>
    <p>Sélection officielle issue du registre de l'Autorité Nationale des Jeux (ANJ). Jeu réservé aux majeurs (+18 ans). <a href="tel:0974751313">Joueurs Info Service : 09 74 75 13 13</a>.</p>
    <div class="mobile-pills">
      <span>Agréés ANJ</span>
      <span>18+ Uniquement</span>
      <span>Jeu Responsable</span>
    </div>
    <div class="brand-list" data-brand-group>
      ${brandCards(list)}
    </div>
  </div>`;
}

function outbound(op) {
  if (!canLink(op)) {
    return `<div class="callout"><p>Aucun lien sortant actif. L'offre de cet opérateur est actuellement suspendue ou n'est pas ouverte aux résidents français.</p></div>`;
  }
  const url = outboundUrl(op);
  const commercial = Boolean(op.affiliateUrl);
  const rel = commercial ? "sponsored noopener noreferrer" : "noopener noreferrer";
  const note = commercial
    ? "Lien partenaire officiel. Si vous ouvrez un compte via ce lien, l'éditeur peut percevoir une commission, sans surcoût pour vous. La position de l'opérateur ne dépend en aucun cas de cette commission."
    : "Lien direct vers le site officiel .fr de l'opérateur enregistré auprès de l'ANJ. Aucun paramètre commercial n'est associé à cette fiche.";
  return `
    <p class="disclosure">${note}</p>
    <p class="actions"><a class="button" data-outbound href="${esc(url)}" rel="${rel}" target="_blank">Accéder au site officiel ${esc(op.brand)} (.fr)</a></p>`;
}

function operatorBody(op, sorted) {
  const trail = crumbs([
    { href: "/", label: "Accueil" },
    { href: "/operateurs/", label: "Opérateurs" },
    { href: `/operateurs/${op.slug}/`, label: op.brand },
  ]);
  const related = sorted
    .filter((item) => item.slug !== op.slug)
    .filter((item) => tagsFor(item).some((tag) => tagsFor(op).includes(tag)))
    .slice(0, 3);
  const relatedHtml = related.length
    ? `<h2>Autres opérateurs agréés dans la même filière</h2><ul>${related
        .map((item) => `<li><a href="/operateurs/${esc(item.slug)}/">${esc(item.brand)}</a> — agrément ${esc(licenseNo(item.sportsLicense || item.turfLicense || item.pokerLicense))}</li>`)
        .join("")}</ul>`
    : "";
  const modalities = op.modalities.map((item) => `<li>${esc(item)}</li>`).join("");

  return {
    body: `${trail.html}
      <p class="kicker">Fiche opérateur certifiée · Registre ANJ</p>
      <h1>${esc(op.brand)}</h1>
      <p class="lede">${esc(op.summary)}</p>
      <dl class="facts">
        <dt>Raison sociale exploitante</dt><dd>${esc(op.entity)}</dd>
        <dt>Paris sportifs en ligne</dt><dd>${licenseCell(op.sportsLicense, op.sportsStatus)}</dd>
        <dt>Paris hippiques en ligne (Turf)</dt><dd>${licenseCell(op.turfLicense, op.turfStatus)}</dd>
        <dt>Poker en ligne</dt><dd>${licenseCell(op.pokerLicense, op.pokerStatus)}</dd>
        <dt>Domaine web officiel homologué</dt><dd><span class="mono">${esc(hostOf(op.officialUrl))}</span></dd>
      </dl>
      <h2>Modalités et offres autorisées par l'ANJ</h2>
      <ul>${modalities}</ul>
      <h2>Garanties et transparence de cette fiche</h2>
      <p>Cette fiche est strictement documentaire. Elle est rédigée à partir des décisions d'agrément rendues publiques par l'Autorité Nationale des Jeux. Nous ne garantissons aucun résultat, ne proposons aucun pronostic payant et n'assurons pas le support client des comptes joueurs.</p>
      ${outbound(op)}
      <p>Source : <a href="https://anj.fr/offre-de-jeu-legale/operateurs-agrees" target="_blank" rel="noopener noreferrer">Registre des opérateurs agréés de l'ANJ</a>. Consultez également notre guide : <a href="/agrement-anj/">Comment fonctionne l'agrément ANJ</a>.</p>
      ${relatedHtml}`,
    schema: schemaScript(trail.schema),
  };
}

function listPage({ path, title, description, kicker, lede, prose, list, filterButtons }) {
  const id = "tableau-operateurs";
  return {
    path,
    title,
    description,
    body: `
      <p class="kicker">${kicker}</p>
      <h1>${title}</h1>
      <p class="lede">${lede}</p>
      <div class="prose">${prose}</div>
      ${filterButtons ? filters(filterButtons, id) : ""}
      ${table(list, "Ordre chronologique des agréments délivrés par l'ANJ. Aucun classement commercial.", id)}
      <p class="muted">Avant toute ouverture de compte, vérifiez impérativement la présence de l'opérateur au registre de l'ANJ et fixez vos limites hebdomadaires de mise.</p>`,
  };
}

assertOperators(operators);
const sorted = [...operators].sort(byLicense);

const pages = [];

pages.push({
  path: "/",
  title: "Opérateurs de jeux d'argent agréés par l'ANJ en France",
  description: "Guide d'information sur les bookmakers, sites de turf et salles de poker légalement autorisés en France par l'Autorité Nationale des Jeux. 100% conforme et vérifié.",
  body: `
    ${mobileSheet(sorted)}
    <section class="hero">
      <div>
        <p class="kicker">Registre officiel · Mis à jour novembre 2026</p>
        <h1>Opérateurs de jeux d'argent agréés en France</h1>
        <p class="lede">Le répertoire indépendant des sites de paris sportifs, hippiques et poker en ligne régulés par l'Autorité Nationale des Jeux (ANJ). Sans promesses de gains, sans opérateurs illégaux et dans le strict respect de la loi.</p>
      </div>
      <aside class="stamp">
        <strong>Portail d'information agréé</strong>
        <p>${sorted.length} opérateurs recensés. Redirections exclusives vers des domaines officiels autorisés en .fr, réservés aux personnes majeures de 18 ans et plus.</p>
      </aside>
    </section>
    
    <div class="grid-2">
      <a class="path" href="/paris-sportifs/">
        <span>Filière légale -PS</span>
        <strong>Paris Sportifs</strong>
        <span class="note">Consultez les bookmakers autorisés, cotes homologuées et règles ANJ.</span>
      </a>
      <a class="path" href="/paris-hippiques/">
        <span>Filière légale -PH</span>
        <strong>Paris Hippiques</strong>
        <span class="note">Les opérateurs de turf en ligne sous le régime du pari mutuel.</span>
      </a>
    </div>

    <div class="grid-3" style="margin-top:1.25rem">
      <a class="card" href="/poker/">
        <h3>Poker en Ligne</h3>
        <p class="muted">Salles de poker agréées pour le Texas Hold'em, l'Omaha et les tournois en liquidité partagée.</p>
      </a>
      <a class="card" href="/casino-en-ligne/">
        <h3>Casinos en France</h3>
        <p class="muted">Comprendre pourquoi les casinos virtuels sont interdits en ligne et les seules options légales.</p>
      </a>
      <a class="card" href="/agrement-anj/">
        <h3>Comprendre l'agrément</h3>
        <p class="muted">Cahier des charges, contrôle technique, TRJ plafonné à 85% et garanties pour les joueurs.</p>
      </a>
    </div>

    <h2>Comment utiliser ce répertoire d'opérateurs</h2>
    <div class="grid-3">
      <article class="card">
        <h3>1. Vérifier l'agrément ANJ</h3>
        <p class="muted">La société exploitante et le nom de domaine en .fr doivent correspondre exactement au registre officiel de l'ANJ.</p>
      </article>
      <article class="card">
        <h3>2. Identifier la filière autorisée</h3>
        <p class="muted">Chaque agrément (-PS, -PH, -PO) délimite les seuls jeux autorisés. Un bookmaker sportif ne peut proposer du poker sans agrément spécifique.</p>
      </article>
      <article class="card">
        <h3>3. Encadrer votre pratique</h3>
        <p class="muted">Les jeux d'argent comportent des risques d'endettement. Configurez systématiquement vos limites de dépôt dès l'ouverture du compte.</p>
      </article>
    </div>

    <h2>Tableau exhaustif des ${sorted.length} opérateurs agréés</h2>
    <p>Ce comparatif classe les opérateurs selon le numéro de référence attribué par l'ANJ. Ce tableau ne constitue pas un classement promotionnel payant.</p>
    ${filters([
      ["tous", "Tous les opérateurs"],
      ["paris-sportifs", "Paris Sportifs"],
      ["paris-hippiques", "Turf & Hippique"],
      ["poker", "Poker en Ligne"],
      ["streaming", "Streaming TV"],
      ["cashout", "Cash Out"],
      ["grilles", "Grilles de pronostics"],
    ], "tous-operateurs")}
    ${table(sorted, "Opérateurs titulaires d'un agrément délivré par l'ANJ en France.", "tous-operateurs")}

    <h2>Nos engagements déontologiques</h2>
    <div class="prose">
      <p>Ce portail n'accepte aucune rémunération pour modifier l'ordre des fiches ou pour masquer une suspension administrative. Nous ne promouvons aucun bonus trompeur, aucun casino en ligne offshore opérant depuis l'étranger et aucun pronostiqueur illégal. Notre démarche est détaillée sur notre page <a href="/methodologie/">Méthodologie</a> et notre modèle dans la <a href="/transparence-affiliation/">Transparence d'affiliation</a>.</p>
      <p>Si vous ressentez une difficulté à maîtriser votre pratique de jeu, contactez immédiatement <a href="/jeu-responsable/">Joueurs Info Service au 09 74 75 13 13</a>. Pour vous interdire l'accès à l'ensemble des jeux d'argent en France, utilisez la démarche officielle de l'<a href="/interdiction-de-jeux/">interdiction volontaire de jeux auprès de l'ANJ</a>.</p>
    </div>`,
});

pages.push(
  listPage({
    path: "/paris-sportifs/",
    title: "Opérateurs de paris sportifs agréés par l'ANJ",
    description: "Liste officielle des bookmakers autorisés en France pour les paris sportifs à cote, cotes boostées, streaming et grilles.",
    kicker: "Agrément Paris Sportifs (-PS)",
    lede: "Seuls les opérateurs disposant d'un agrément avec le suffixe -PS délivré par l'ANJ sont autorisés à enregistrer des paris sportifs en France.",
    prose: `<p>En France, la loi encadre strictement les compétitions et les types de paris autorisés. Le catalogue officiel de l'ANJ exclut les paris susceptibles de manipulation (par exemple, le nombre de cartons jaunes individuels ou les compétitions amateures non homologuées). Le Taux de Retour aux Joueurs (TRJ) moyen est plafonné à 85% par an afin d'éviter la spirale du jeu compulsif. Toutes les marques listées ci-dessous respectent scrupuleusement ces exigences.</p>`,
    list: sorted.filter((op) => op.sportsLicense && op.sportsStatus === "active"),
    filterButtons: [
      ["tous", "Tous"],
      ["streaming", "Avec streaming vidéo"],
      ["cashout", "Avec Cash Out"],
      ["grilles", "Avec grilles de pronostics"],
    ],
  }),
);

pages.push(
  listPage({
    path: "/paris-hippiques/",
    title: "Opérateurs de paris hippiques en ligne (Turf)",
    description: "Les sites de turf légalement autorisés par l'ANJ en France pour parier sur les courses de chevaux en direct sous le régime du pari mutuel.",
    kicker: "Agrément Paris Hippiques (-PH)",
    lede: "Les paris hippiques en ligne sont régis en France par le principe du pari mutuel : les enjeux des parieurs sont mutualisés puis redistribués après déduction légale.",
    prose: `<p>Sur le marché français, le PMU demeure l'acteur de référence historique, mais plusieurs opérateurs alternatifs majeurs tels que ZEturf, Genybet, Betclic, Unibet et France Pari détiennent un agrément hippique spécifique délivré par l'ANJ. Chacun d'entre eux propose des formules variées : e-Simple, Jumelé, Trio, e-Quinté+, assortis de cotes en direct et d'analyses hippiques spécialisées.</p>`,
    list: sorted.filter((op) => op.turfLicense && op.turfStatus === "active"),
  }),
);

pages.push(
  listPage({
    path: "/poker/",
    title: "Salles de poker en ligne agréées ANJ",
    description: "Les opérateurs de poker légaux en France : Texas Hold'em, Omaha, tournois majeurs et liquidité partagée européenne.",
    kicker: "Agrément Poker en Ligne (-PO)",
    lede: "Seules les salles détenant un agrément -PO peuvent proposer du poker en argent réel aux résidents français.",
    prose: `<p>L'ANJ autorise deux variantes majeures de poker en ligne : le Texas Hold'em Poker et l'Omaha Poker, sous forme de cash game ou de tournois. Depuis 2018, la France participe au dispositif de <strong>liquidité partagée européenne</strong> avec l'Espagne et le Portugal, permettant aux joueurs français de se mesurer à des adversaires de ces pays sur les plateformes homologuées comme Winamax, PokerStars et Betclic.</p>`,
    list: sorted.filter((op) => op.pokerLicense && op.pokerStatus === "active"),
  }),
);

pages.push(
  listPage({
    path: "/operateurs/",
    title: "Tous les opérateurs de jeux d'argent agréés en France",
    description: "Répertoire complet et vérifié de toutes les entités agréées par l'ANJ pour les paris sportifs, hippiques et le poker.",
    kicker: "Registre Complet",
    lede: "Toutes les marques et sociétés exploitantes inscrites au registre officiel de l'Autorité Nationale des Jeux.",
    prose: `<p>Cliquez sur le nom d'un opérateur ou sur « Consulter » pour accéder à sa fiche d'identité complète : raison sociale, numéros d'agréments exacts, modalités autorisées et vérifications de conformité. Les boutons de visite sortants dirigent exclusivement vers les domaines officiels en .fr déclarés auprès du régulateur.</p>`,
    list: sorted,
  }),
);

for (const op of sorted) {
  const view = operatorBody(op, sorted);
  pages.push({
    path: `/operateurs/${op.slug}/`,
    title: `${op.brand} : Agrément ANJ, modalités et informations légales`,
    description: `${op.brand} (${op.entity}). Fiche descriptive factuelle issue du registre officiel de l'ANJ. Paris sportifs, turf ou poker légaux.`,
    body: view.body,
    schema: view.schema,
  });
}

for (const guide of guidePages(site)) {
  pages.push({
    path: guide.path,
    title: guide.title,
    description: guide.description,
    body: `${crumbs([{ href: "/", label: "Accueil" }, { href: guide.path, label: guide.title }]).html}${guide.body}`,
    schema: schemaScript(
      guide.schema ||
        crumbs([
          { href: "/", label: "Accueil" },
          { href: guide.path, label: guide.title },
        ]).schema,
    ),
  });
}

pages.push({
  path: "/404.html",
  title: "Page non trouvée",
  description: "Cette page n'existe pas ou a été déplacée.",
  robots: "noindex,nofollow",
  body: `
    <h1>Page non trouvée (Erreur 404)</h1>
    <p class="lede">La page que vous recherchez n'existe pas ou a été déplacée.</p>
    <div class="prose">
      <p>Vous pouvez revenir à la page d'<a href="/">accueil</a> ou consulter l'annuaire de <a href="/operateurs/">tous les opérateurs agréés</a>.</p>
      <p>Si vous recherchez des informations sur le jeu responsable ou l'aide aux joueurs, consultez notre guide sur le <a href="/jeu-responsable/">jeu responsable</a> ou appelez Joueurs Info Service au <strong>09 74 75 13 13</strong>.</p>
    </div>`,
});

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, "assets"), { recursive: true });
cpSync(join(root, "src/styles.css"), join(dist, "assets/styles.css"));
cpSync(join(root, "src/site.js"), join(dist, "assets/site.js"));
if (existsSync(join(root, "public/favicon.svg"))) {
  cpSync(join(root, "public/favicon.svg"), join(dist, "favicon.svg"));
}
if (existsSync(join(root, "public/logos"))) {
  cpSync(join(root, "public/logos"), join(dist, "logos"), { recursive: true });
}

const written = [];
for (const page of pages) {
  const file = page.path === "/404.html" ? join(dist, "404.html") : page.path === "/" ? join(dist, "index.html") : join(dist, page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  const html = layout({
    site,
    title: page.title,
    description: page.description,
    path: page.path === "/404.html" ? "/404.html" : page.path,
    body: page.body,
    schema: page.schema || "",
    robots: page.robots,
  });
  writeFileSync(file, html);
  written.push(html);
}

const indexable = siteIsIndexable(site);
const origin = String(site.publicUrl || "").trim().replace(/\/$/, "");
const lastmod = site.reviewed || "";
const urls = origin
  ? pages
      .filter((page) => page.path !== "/404.html")
      .map((page) => `${origin}${page.path === "/" ? "/" : page.path}`)
  : [];

writeFileSync(
  join(dist, "robots.txt"),
  `${indexable ? "User-agent: *\nAllow: /\n" : "User-agent: *\nDisallow: /\n"}${
    origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ""
  }`,
);

writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`)
    .join("\n")}\n</urlset>\n`,
);

const blob = written.join("\n");
const requiredPhrases = [
  "Autorité Nationale des Jeux",
  "09 74 75 13 13",
  "joueurs-info-service.fr",
  "18+",
  "ne propose aucun jeu d'argent",
];
for (const phrase of requiredPhrases) {
  if (!blob.includes(phrase)) {
    throw new Error(`Phrase obligatoire manquante dans le site généré : ${phrase}`);
  }
}

if (!blob.includes('rel="noopener noreferrer"') && !blob.includes('rel="sponsored noopener noreferrer"')) {
  throw new Error("Absence d'attributs rel sécurisés sur les liens sortants");
}

console.log(`Succès : ${pages.length} pages générées dans dist/`);
console.log(indexable ? "Indexation Google/Moteurs : ACTIVÉE (readyToIndex: true)" : "Indexation : DÉSACTIVÉE (Remplir data/site.json)");
