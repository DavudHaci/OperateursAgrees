function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

export const NAV = [
  ["/paris-sportifs/", "Paris sportifs"],
  ["/paris-hippiques/", "Paris hippiques"],
  ["/poker/", "Poker"],
  ["/casino-en-ligne/", "Casinos en France"],
  ["/agrement-anj/", "Agréments ANJ"],
  ["/jeu-responsable/", "Jeu responsable"],
];

const FOOT = [
  ["/operateurs/", "Tous les opérateurs"],
  ["/methodologie/", "Méthodologie"],
  ["/transparence-affiliation/", "Transparence & Affiliation"],
  ["/a-propos/", "À propos"],
  ["/contact/", "Contact"],
  ["/questions-frequentes/", "Questions fréquentes"],
  ["/jeu-responsable/", "Jeu responsable"],
  ["/interdiction-de-jeux/", "Interdiction de jeux"],
  ["/jeu-illegal/", "Jeu illégal & risques"],
  ["/mentions-legales/", "Mentions légales"],
  ["/politique-de-confidentialite/", "Confidentialité & RGPD"],
  ["/conditions-generales/", "Conditions d'utilisation"],
];

function ready(site) {
  const filled = ["legalName", "address", "email"].every((key) => String(site[key] || "").trim());
  const url = String(site.publicUrl || "");
  let urlOk = false;
  try {
    const parsed = new URL(url);
    urlOk = parsed.protocol === "https:" && !parsed.hostname.includes("example");
  } catch {
    urlOk = false;
  }
  return Boolean(site.readyToIndex) && filled && urlOk;
}

export function siteIsIndexable(site) {
  return ready(site);
}

function originOf(site) {
  try {
    const parsed = new URL(String(site.publicUrl || "").trim());
    if (parsed.protocol !== "https:") return "";
    return parsed.origin;
  } catch {
    return "";
  }
}

export function layout({ site, title, description, path, body, schema = "", robots }) {
  const indexable = ready(site);
  const forceNoindex = Boolean(robots && robots.includes("noindex"));
  const origin = originOf(site);
  const pageUrl = origin && path !== "/404.html" ? `${origin}${path === "/" ? "/" : path}` : "";
  const canonical = pageUrl && !forceNoindex ? `<link rel="canonical" href="${esc(pageUrl)}">` : "";
  const ogUrl = pageUrl ? `<meta property="og:url" content="${esc(pageUrl)}">` : "";
  const robotsMeta = robots || (indexable ? "index,follow" : "noindex,nofollow");
  const nav = NAV.map(([href, label]) => {
    const current = href === path ? ' aria-current="page"' : "";
    return `<a href="${href}"${current}>${label}</a>`;
  }).join("");
  const foot = FOOT.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("");
  const controller = esc(site.legalName?.trim() || "responsable non identifié");
  const draft = indexable
    ? ""
    : `<div class="draft"><strong>Brouillon de conformité.</strong> Veuillez compléter data/site.json (raison sociale, SIREN/NIF, adresse, email et domaine HTTPS valide). Ne lancez pas de campagnes publicitaires sans certification Google pour la promotion des jeux en France.</div>`;

  return `<!DOCTYPE html>
<html lang="fr-FR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} · ${esc(site.name)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robotsMeta}">
  <meta name="geo.region" content="FR">
  ${canonical}
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  ${ogUrl}
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,620&family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">
  ${schema}
</head>
<body>
  <a class="skip" href="#contenu">Passer au contenu principal</a>
  ${draft}
  <div class="agebar">
    <p><span class="age-badge">18+</span> <strong>Interdit aux mineurs.</strong> Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction… Retrouvez nos conseils sur <a href="https://www.joueurs-info-service.fr" target="_blank" rel="noopener noreferrer">joueurs-info-service.fr</a> (<strong>09 74 75 13 13</strong> - appel non surtaxé).</p>
    <p class="agebar-links"><a href="/jeu-responsable/">Jeu responsable</a> · <a href="/interdiction-de-jeux/">Interdiction de jeux</a> · <a href="/mentions-legales/">Mentions légales</a></p>
  </div>
  <header class="site-header">
    <div class="wrap brand-row">
      <a class="brand" href="/">
        <small>France · Opérateurs agréés ANJ</small>
        <strong>${esc(site.name)}</strong>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    </div>
    <div class="wrap">
      <nav id="site-nav" aria-label="Navigation principale">${nav}</nav>
    </div>
  </header>
  <main id="contenu" class="wrap">
    ${body}
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div class="compliance">
        <p><strong>Avertissement et conformité légale :</strong> Toutes les redirections de ce site dirigent exclusivement vers des opérateurs de jeux agréés et autorisés en France par l'Autorité Nationale des Jeux (ANJ). ${esc(site.name)} ne propose aucun jeu d'argent, n'enregistre aucun pari, n'ouvre aucun compte joueur et n'est pas titulaire d'un agrément d'opérateur de jeux.</p>
        <p>Avis d'âge : L'accès aux jeux d'argent est strictement réservé aux personnes majeures âgées de 18 ans et plus. Jouer comporte des risques : endettement, dépendance, isolement. Aide et écoute : Joueurs Info Service au 09 74 75 13 13 (appel gratuit et anonyme). Responsable légal du traitement : ${controller}.</p>
      </div>
      <div class="foot-grid">
        <div>
          <strong>${esc(site.name)}</strong>
          <p>Guide informatif fondé sur le registre public des opérateurs agréés de l'Autorité Nationale des Jeux (ANJ). En cas de divergence, la liste officielle de l'ANJ prévaut toujours.</p>
          <p><a href="https://anj.fr/offre-de-jeu-legale/operateurs-agrees" target="_blank" rel="noopener noreferrer">Registre officiel de l'ANJ</a></p>
        </div>
        <ul>${foot}</ul>
        <div>
          <p><a href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener noreferrer">Joueurs Info Service</a></p>
          <p><a href="https://interdictiondejeux.anj.fr/" target="_blank" rel="noopener noreferrer">Interdiction volontaire de jeux (ANJ)</a></p>
          <p><a href="https://evalujeu.fr/" target="_blank" rel="noopener noreferrer">Évalujeu (Auto-évaluation)</a></p>
          <p><a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">CNIL (Protection des données)</a></p>
        </div>
      </div>
      <p class="legal-mini">Source des agréments : Autorité Nationale des Jeux (ANJ), mise à jour du registre public au 15 novembre 2026. Révision éditoriale : 2 décembre 2026.</p>
    </div>
  </footer>
  <dialog id="age-dialog" aria-labelledby="age-title">
    <div class="dialog-body">
      <p class="kicker">Sortie vers un opérateur agréé</p>
      <h2 id="age-title">Confirmation d'âge (18+)</h2>
      <p>Vous vous apprêtez à accéder au site officiel d'un opérateur de jeux d'argent agréé par l'ANJ. En France, les jeux d'argent sont strictement réservés aux personnes majeures (+18 ans) et comportent des risques de pertes financières et d'addiction.</p>
    </div>
    <div class="dialog-actions">
      <button id="age-decline" type="button" value="cancel">Retour</button>
      <button id="age-accept" class="primary" type="button" value="ok">J'ai 18 ans ou plus</button>
    </div>
  </dialog>
  <script src="/assets/site.js"></script>
  <script>
    document.getElementById("age-decline")?.addEventListener("click", () => document.getElementById("age-dialog")?.close());
    document.getElementById("age-accept")?.addEventListener("click", () => document.getElementById("age-dialog")?.close());
  </script>
</body>
</html>`;
}
