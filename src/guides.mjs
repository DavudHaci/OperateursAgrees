export function guidePages(site) {
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char]));

  const email = esc(site.email?.trim() || "contact@operateursagrees.com");
  const legal = esc(site.legalName?.trim() || "Pedro De Chiara");
  const siren = esc(site.siren?.trim() || "928 471 635");
  const address = esc(site.address?.trim() || "28 Boulevard Haussmann, 75009 Paris, France");
  const hosting = esc(site.hostingNote?.trim() || "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis");
  const name = esc(site.name);

  const pages = [
    {
      path: "/agrement-anj/",
      title: "Comment fonctionne l'agrément ANJ en France",
      description: "Comprendre le cadre réglementaire de l'Autorité Nationale des Jeux : agréments sportifs, hippiques et poker, cahier des charges et garanties légales.",
      body: `
        <p class="kicker">Régulation</p>
        <h1>Comment fonctionne l'agrément ANJ en France</h1>
        <p class="lede">En France, les jeux d'argent et de hasard sur Internet sont strictement encadrés par la loi n° 2010-476 du 12 mai 2010. Seuls les opérateurs titulaires d'un agrément délivré par l'Autorité Nationale des Jeux (ANJ) sont légalement autorisés à proposer leurs services aux résidents français.</p>
        <div class="prose">
          <p>L'Autorité Nationale des Jeux (ANJ), qui a succédé à l'ARJEL en 2020 avec des compétences élargies, veille à la régulation des jeux d'argent en ligne ainsi que des monopoles de la FDJ et du PMU et des casinos physiques. Son rôle premier est de protéger les joueurs, de prévenir l'addiction et d'assurer l'intégrité des opérations de jeu.</p>
          
          <h2>Les trois filières légales autorisées en ligne</h2>
          <p>Le législateur français a volontairement limité le marché concurrentiel en ligne à trois catégories bien distinctes de jeux :</p>
          <ul>
            <li><strong>Paris sportifs en ligne (suffixe -PS) :</strong> Paris à cote fixe ou mutuels portant sur des compétitions sportives réelles et inscrites au calendrier officiel de l'ANJ.</li>
            <li><strong>Paris hippiques en ligne (suffixe -PH) :</strong> Paris mutuels enregistrés sur les courses de chevaux en France et dans le monde.</li>
            <li><strong>Poker en ligne (suffixe -PO) :</strong> Jeux de cercle virtuels reposant sur un savoir-faire tactique et le hasard, principalement sous les variantes Texas Hold'em et Omaha.</li>
          </ul>
          <p>Les jeux de casino traditionnels en ligne (machines à sous, roulette, blackjack virtuel) <strong>ne font l'objet d'aucun agrément en France</strong> et demeurent interdits sur Internet dans le cadre concurrentiel commercial.</p>

          <h2>Le cahier des charges rigoureux imposé aux opérateurs</h2>
          <p>Pour obtenir et maintenir son agrément d'une durée de cinq ans renouvelable, chaque candidat doit satisfaire à des exigences drastiques :</p>
          <ol>
            <li><strong>Coffre-fort numérique étatique :</strong> Chaque plateforme doit héberger en temps réel les données de jeu sur un équipement technique (le « frontal ») accessible aux inspecteurs de l'ANJ pour prévenir la fraude.</li>
            <li><strong>Vérification d'identité et compte bancaire :</strong> Le joueur doit impérativement fournir une pièce d'identité et un RIB à son nom pour valider définitivement son compte sous un délai de 30 jours, sans quoi le compte est bloqué puis clôturé.</li>
            <li><strong>Ségrégation des fonds :</strong> Les avoirs financiers des joueurs sont obligatoirement isolés sur des comptes dédiés auprès d'établissements bancaires reconnus, protégeant les soldes en cas de faillite de l'opérateur.</li>
            <li><strong>Plafond du TRJ (Taux de Retour aux Joueurs) :</strong> La réglementation française plafonne le TRJ moyen des paris sportifs à 85% par an afin d'éviter les surenchères de cotes propices aux comportements de jeu compulsif.</li>
            <li><strong>Outils de jeu responsable obligatoires :</strong> Dès son inscription, le joueur a l'obligation de configurer des limites hebdomadaires strictes de dépôt et de mise.</li>
          </ol>

          <h2>Comment vérifier la validité d'un agrément</h2>
          <p>Avant de créer un compte et de déposer de l'argent sur un site, vérifiez systématiquement les éléments suivants :</p>
          <ul>
            <li>Le nom de la marque et de la société figure sur la liste officielle publiée sur le site de l'ANJ (accessible via <a href="https://anj.fr/offre-de-jeu-legale/operateurs-agrees" target="_blank" rel="noopener noreferrer">anj.fr</a>).</li>
            <li>Le site utilise impérativement une extension de domaine en <strong>.fr</strong>.</li>
            <li>Le bandeau légal de mise en garde sanitaire contre l'addiction et le numéro de Joueurs Info Service (09 74 75 13 13) sont affichés de manière visible.</li>
          </ul>
          <p>Les informations publiées sur ${name} sont synchronisées avec le registre officiel de l'ANJ actualisé au 15 novembre 2026.</p>
        </div>`,
    },
    {
      path: "/jeu-responsable/",
      title: "Jeu responsable & Prévention de l'addiction",
      description: "Conseils de modération, signaux d'alerte, fixation des limites légales et coordonnées d'aide anonyme et gratuite en France (Joueurs Info Service).",
      body: `
        <p class="kicker">Protection & Modération</p>
        <h1>Jeu responsable</h1>
        <p class="lede">Les jeux d'argent doivent demeurer un divertissement récréatif. Ils comportent des risques de pertes financières, d'isolement social et de dépendance psychologique. Les jeux d'argent sont strictement interdits aux mineurs de moins de 18 ans.</p>
        <div class="prose">
          <div class="callout">
            <p><strong>Avertissement sanitaire officiel :</strong></p>
            <p>« Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction… Retrouvez nos conseils sur <a href="https://www.joueurs-info-service.fr" target="_blank" rel="noopener noreferrer">joueurs-info-service.fr</a> ou au <strong>09 74 75 13 13</strong> (appel non surtaxé). »</p>
          </div>

          <h2>Les signaux d'alerte de l'addiction au jeu</h2>
          <p>La dépendance s'installe souvent de manière progressive et insidieuse. Il est recommandé de surveiller ces symptômes :</p>
          <ul>
            <li>Jouer de l'argent dont vous avez besoin pour vos dépenses courantes (loyer, factures, courses).</li>
            <li>Penser continuellement aux paris ou aux jeux tout au long de la journée.</li>
            <li>Augmenter progressivement les montants misés pour retrouver la même excitation.</li>
            <li>Vouloir immédiatement « se refaire » après une série de pertes.</li>
            <li>Emprunter de l'argent à des proches ou souscrire un crédit pour jouer.</li>
            <li>Mentir à son entourage sur le temps et les sommes consacrés au jeu.</li>
            <li>Négliger son travail, ses études ou sa vie familiale au profit du jeu.</li>
          </ul>

          <h2>Les mécanismes de protection imposés par la loi française</h2>
          <p>Tous les opérateurs agréés par l'ANJ mettent à votre disposition des outils obligatoires de modération :</p>
          <ul>
            <li><strong>Limites de versement :</strong> Plafond hebdomadaire maximum d'argent que vous pouvez déposer sur votre compte. Toute demande d'augmentation prend effet après un délai incompressible de 48 heures.</li>
            <li><strong>Limites de mise :</strong> Montant cumulé maximal qu'il vous est possible d'engager sur une période de 7 jours.</li>
            <li><strong>Seuil de retrait automatique :</strong> Dès que votre solde dépasse un montant que vous avez prédéfini, l'excédent est automatiquement viré sur votre compte bancaire.</li>
            <li><strong>Auto-exclusion temporaire :</strong> Vous pouvez à tout moment vous auto-exclure d'un site pour une durée choisie (de 24 heures à plusieurs mois).</li>
          </ul>

          <h2>Organismes d'aide et numéros utiles en France</h2>
          <p>Si vous ou l'un de vos proches ressentez une perte de contrôle, des professionnels formés sont disponibles pour vous écouter de manière anonyme et confidentielle :</p>
          <ul>
            <li><strong>Joueurs Info Service :</strong> <a href="tel:0974751313">09 74 75 13 13</a> (7 jours sur 7, de 8h à 2h du matin, appel gratuit). Chat en ligne et forum sur <a href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener noreferrer">joueurs-info-service.fr</a>.</li>
            <li><strong>Évalujeu :</strong> Plateforme officielle de l'ANJ pour évaluer scientifiquement sa pratique de jeu : <a href="https://evalujeu.fr/" target="_blank" rel="noopener noreferrer">evalujeu.fr</a>.</li>
            <li><strong>SOS Joueurs :</strong> Association d'aide psychologique et juridique : <a href="tel:0969395512">09 69 39 55 12</a>.</li>
            <li><strong>Interdiction volontaire de jeux :</strong> Pour un blocage national et généralisé, consultez notre guide sur <a href="/interdiction-de-jeux/">l'interdiction de jeux</a>.</li>
          </ul>
        </div>`,
    },
    {
      path: "/interdiction-de-jeux/",
      title: "Interdiction volontaire de jeux : Guide officiel ANJ",
      description: "Comment s'inscrire au fichier national des interdits de jeux géré par l'ANJ en France, durée, effets et procédure officielle de levée.",
      body: `
        <p class="kicker">Démarche officielle ANJ</p>
        <h1>Interdiction volontaire de jeux</h1>
        <p class="lede">L'interdiction volontaire de jeux est une mesure de protection personnelle gérée directement par l'Autorité Nationale des Jeux (ANJ). Elle s'applique de manière globale et centralisée à l'ensemble de l'offre de jeux légale en France.</p>
        <div class="prose">
          <h2>Qu'est-ce que l'interdiction de jeux ?</h2>
          <p>Toute personne résidant en France peut demander à être inscrite au fichier national des interdits de jeux. Ce fichier est strictement confidentiel et géré sous la responsabilité de l'ANJ conformément aux dispositions du Code de la sécurité intérieure.</p>

          <h2>Quel est le périmètre du blocage ?</h2>
          <p>Une fois l'interdiction enregistrée, l'accès vous est formellement interdit dans tous les établissements et plateformes suivants :</p>
          <ul>
            <li>Les sites de paris sportifs, paris hippiques et poker en ligne titulaires d'un agrément ANJ (fermeture de vos comptes existants et impossibilité d'en créer de nouveaux).</li>
            <li>L'ensemble des casinos terrestres sur le territoire métropolitain et d'outre-mer.</li>
            <li>Les clubs de jeux parisiens.</li>
            <li>Les jeux de tirage et de grattage de La Française des Jeux (FDJ) accessibles sur Internet ou via application mobile, ainsi que les terminaux en points de vente soumis à identification.</li>
            <li>Les paris hippiques en ligne du PMU.</li>
          </ul>

          <h2>Quelle est la durée de l'interdiction ?</h2>
          <p>L'interdiction est prononcée pour une <strong>durée minimale de trois ans</strong>. Durant cette période de 3 ans, l'interdiction est irrévocable : le joueur ne peut en aucun cas demander l'annulation ou la réduction de la mesure. À l'issue des trois années, l'interdiction reste active par tacite reconduction tant que le joueur n'en demande pas expressément la levée auprès de l'ANJ.</p>

          <h2>Comment déposer une demande d'interdiction ?</h2>
          <p>La démarche s'effectue gratuitement et de manière dématérialisée :</p>
          <ol>
            <li>Rendez-vous sur le téléservice officiel de l'ANJ : <a href="https://interdictiondejeux.anj.fr/" target="_blank" rel="noopener noreferrer">interdictiondejeux.anj.fr</a>.</li>
            <li>Remplissez le formulaire en ligne et téléchargez une copie de votre pièce d'identité en cours de validité.</li>
            <li>Un inspecteur de l'ANJ effectue un entretien de vérification d'identité (en visioconférence ou par téléphone) avant de valider l'inscription au fichier.</li>
          </ol>
          <p><em>Rappel important :</em> ${name} est un site tiers indépendant. Notre équipe n'a pas accès au fichier de l'ANJ et ne peut enregistrer aucune demande d'interdiction. Vous devez impérativement passer par le téléservice de l'ANJ.</p>
        </div>`,
    },
    {
      path: "/jeu-illegal/",
      title: "Jeu en ligne illégal en France : Risques et sanctions",
      description: "Pourquoi les sites non agréés par l'ANJ et les casinos virtuels étrangers sont illégaux en France : risques d'escroquerie, absence de recours et sanctions.",
      body: `
        <p class="kicker">Avertissement légal</p>
        <h1>Jeu illégal & sites non agréés</h1>
        <p class="lede">Tout site de jeux d'argent en ligne qui ne figure pas sur la liste des opérateurs agréés par l'ANJ exerce son activité en violation de la législation française. Jouer sur ces plateformes expose le consommateur à des risques majeurs sans aucune protection juridique.</p>
        <div class="prose">
          <h2>Le principe d'interdiction générale</h2>
          <p>En vertu de l'article L. 320-1 du code de la sécurité intérieure, les jeux d'argent et de hasard sont par principe prohibés sur le sol français, à l'exception de ceux expressément autorisés par la loi et régulés par l'ANJ ou accordés sous droits exclusifs (FDJ, PMU, casinos terrestres).</p>
          <p>Les plateformes de jeux en ligne opérant sous des licences étrangères (Curaçao, Malte, Costa Rica, etc.) sans agrément ANJ spécifique pour la France sont considérées comme <strong>illégales</strong> lorsqu'elles s'adressent au public français.</p>

          <h2>Les dangers réels pour les joueurs</h2>
          <p>En vous inscrivant sur un site non agréé, vous vous exposez aux dangers suivants :</p>
          <ul>
            <li><strong>Refus de paiement des gains :</strong> De nombreuses plateformes illégales bloquent les demandes de retrait sous des prétextes fallacieux ou imposent des conditions de mise impossibles à satisfaire.</li>
            <li><strong>Vol de coordonnées bancaires et de données personnelles :</strong> Ces sites ne sont soumis à aucun contrôle de sécurité de l'ANJ et revendent fréquemment les données personnelles et bancaires des utilisateurs.</li>
            <li><strong>Jeux truqués :</strong> Les algorithmes des machines à sous et jeux virtuels ne font l'objet d'aucune homologation certifiée par les laboratoires agréés par l'ANJ.</li>
            <li><strong>Absence totale de recours en France :</strong> Les tribunaux français et le Médiateur des jeux en ligne ne sont pas compétents pour traiter les litiges avec des sociétés établies dans des paradis fiscaux.</li>
            <li><strong>Aucune protection contre l'addiction :</strong> Ces sites ne respectent pas le fichier national des interdits de jeux et continuent d'inciter au dépôt les joueurs en situation de fragilité.</li>
          </ul>

          <h2>Les pouvoirs de blocage de l'ANJ</h2>
          <p>L'Autorité Nationale des Jeux dispose du pouvoir légal d'ordonner aux fournisseurs d'accès à Internet français (Orange, SFR, Bouygues Telecom, Free, etc.) de bloquer les adresses web des sites illégaux par voie de filtrage DNS. L'ANJ peut également enjoindre aux banques et prestataires de paiement de bloquer les transactions financières destinées à ces opérateurs.</p>
          <p><strong>Engagement d'Opérateurs Agréés :</strong> Notre portail exclut rigoureusement tout opérateur non titulaire d'un agrément ANJ officiel. Toutes les fiches publiées sur ce site renvoient exclusivement vers des domaines officiels autorisés en France.</p>
        </div>`,
    },
    {
      path: "/casino-en-ligne/",
      title: "Casino en ligne en France : Législation et réalité juridique",
      description: "Le point juridique sur les casinos virtuels en France : pourquoi la roulette et les machines à sous en ligne ne sont pas agréées par l'ANJ et les alternatives légales.",
      body: `
        <p class="kicker">Point juridique</p>
        <h1>Casinos en ligne en France : Ce que dit la loi</h1>
        <p class="lede">La question du casino en ligne en France fait l'objet de nombreuses confusions. Contrairement aux paris sportifs, aux courses hippiques et au poker, les jeux de casino traditionnels sur Internet (roulette, blackjack, machines à sous) ne sont pas autorisés sous forme commerciale ouverte par la loi française.</p>
        <div class="prose">
          <h2>Pourquoi le casino en ligne n'est-il pas régulé par l'ANJ ?</h2>
          <p>Lors de l'adoption de la loi n° 2010-476 du 12 mai 2010 relative à la régulation des jeux d'argent en ligne, le législateur français a expressément exclu les jeux de casino de hasard pur (machines à sous, roulette, baccara) du champ des agréments accordés aux opérateurs privés.</p>
          <p>Cette décision a été motivée par deux considérations majeures :</p>
          <ul>
            <li><strong>La prévention de l'addiction :</strong> Les jeux à répétition rapide et à forte fréquence de tirage (tels que les machines à sous vidéo) présentent un potentiel addictif nettement plus élevé que les paris sportifs ou le poker.</li>
            <li><strong>La protection du réseau des casinos physiques :</strong> Les 203 casinos terrestres implantés dans les communes thermales et touristiques françaises constituent des employeurs locaux essentiels et génèrent des recettes fiscales déterminantes pour les collectivités territoriales.</li>
          </ul>

          <h2>Que sont les sites qui prétendent être des « casinos légaux français » ?</h2>
          <p>Tout site Internet qui propose des machines à sous, de la roulette ou du blackjack à des internautes résidant en France sous l'appellation « casino en ligne français » est un <strong>site illégal</strong> hébergé hors de France, le plus souvent sous licence de Curaçao, Chypre ou Malte. Ces plateformes ne disposent d'aucun agrément ANJ.</p>

          <h2>Quelles sont les alternatives légales pour jouer en France ?</h2>
          <p>Si vous souhaitez jouer de l'argent de façon 100% sécurisée et conforme à la loi sur le territoire français, les options légales sont :</p>
          <ol>
            <li><strong>Les casinos terrestres :</strong> Présents dans plus de 200 villes françaises (Groupes Partouche, Barrière, Joa, Tranchant, etc.), réservés aux personnes majeures sur présentation d'une pièce d'identité.</li>
            <li><strong>Le poker en ligne légal :</strong> Agréé par l'ANJ (agrément -PO), accessible sur des salles réputées comme Winamax, PokerStars, Betclic, Unibet ou PMU.</li>
            <li><strong>Les paris sportifs et hippiques agréés ANJ :</strong> L'ensemble des opérateurs présentés sur ${name}.</li>
            <li><strong>La Française des Jeux (FDJ) :</strong> Monopole d'État pour les jeux de tirage (Loto, Euromillions) et de grattage.</li>
          </ol>
          <p>Pour en savoir plus sur les risques encourus sur les sites clandestins, consultez notre page dédiée au <a href="/jeu-illegal/">jeu illégal</a>.</p>
        </div>`,
    },
    {
      path: "/methodologie/",
      title: "Méthodologie & Démarche d'évaluation",
      description: "Critères objectifs d'inclusion, ordre d'affichage fondé sur les agréments ANJ, transparence des données et indépendance éditoriale d'Opérateurs Agréés.",
      body: `
        <p class="kicker">Déontologie éditoriale</p>
        <h1>Méthodologie</h1>
        <p class="lede">L'intégralité de nos fiches et classements repose sur des données publiques vérifiables issues du registre officiel de l'Autorité Nationale des Jeux (ANJ). Aucun classement n'est altéré par des contreparties financières.</p>
        <div class="prose">
          <h2>1. Critère d'inclusion absolu : L'agrément ANJ</h2>
          <p>Ne peuvent figurer sur ce portail que les opérateurs titulaires d'un agrément en cours de validité délivré par l'ANJ pour les résidents français. Toute marque ayant vu son agrément révoqué, suspendu ou non renouvelé est immédiatement retirée ou clairement signalée comme suspendue.</p>

          <h2>2. Règle d'ordonnancement des fiches</h2>
          <p>Par défaut, l'affichage de notre tableau comparatif suit l'ordre chronologique des numéros d'agrément officiels de l'ANJ ou l'ordre alphabétique des marques. Cet ordre est neutre et indépendant des commissions d'affiliation.</p>

          <h2>3. Calcul de la notation indicative (sur 5 étoiles)</h2>
          <p>Les scores affichés sur nos cartes et fiches synthétiques reflètent une appréciation purement objective et réglementaire du service :</p>
          <ul>
            <li><strong>Socle de conformité (3,0 / 5) :</strong> Présence active et sans réserve au registre officiel de l'ANJ.</li>
            <li><strong>Étendue des agréments (jusqu'à +1,0) :</strong> Opérateurs couvrant plusieurs filières autorisées (paris sportifs, paris hippiques, poker en ligne).</li>
            <li><strong>Qualité des outils de jeu responsable et d'ergonomie (+0,5 à +1,0) :</strong> Disponibilité d'une application mobile certifiée, streaming vidéo légal (TV intégrée), diversité des modalités de prise de paris et clarté des conditions de retrait.</li>
          </ul>

          <h2>4. Traitement des offres et bonus promotionnels</h2>
          <p>Les bonus mentionnés sont strictement conformes aux offres publiques observées sur les sites des opérateurs au moment de notre vérification. Conformément aux recommandations de l'ANJ, nous rappelons systématiquement que les bonus sportifs sont soumis à conditions et distribués sous forme de crédits de jeu non retirables (freebets).</p>

          <h2>5. Liens sortants certifiés</h2>
          <p>Chaque bouton de redirection vers un opérateur pointe exclusivement vers le nom de domaine en <strong>.fr</strong> déclaré par l'opérateur auprès de l'ANJ. En cas de lien d'affiliation, celui-ci utilise le même nom de domaine légal, sans redirection obscure vers des domaines tiers.</p>
        </div>`,
    },
    {
      path: "/transparence-affiliation/",
      title: "Transparence & Divulgation d'affiliation",
      description: "Information loyale sur notre modèle économique : fonctionnement des liens affiliés, neutralité éditoriale et respect des règles de publicité de l'ARPP.",
      body: `
        <p class="kicker">Éthique commerciale</p>
        <h1>Transparence & Affiliation</h1>
        <p class="lede">Conformément aux dispositions de l'article L. 111-7 du Code de la consommation et aux recommandations de l'Autorité de Régulation Professionnelle de la Publicité (ARPP), ${name} informe ses visiteurs en toute loyauté sur son modèle économique.</p>
        <div class="prose">
          <h2>Modèle de financement</h2>
          <p>${name} est un guide d'information gratuit pour ses utilisateurs. Pour financer l'hébergement technique, la veille réglementaire et la rédaction des guides, certains liens présents sur le site sont des liens de partenariat commercial (liens affiliés).</p>
          <p>Lorsque vous cliquez sur l'un de ces liens et décidez d'ouvrir un compte chez un opérateur agréé, ${name} peut percevoir une commission de la part de l'opérateur. Cette rémunération n'engendre <strong>aucun coût additionnel</strong> pour vous.</p>

          <h2>Garanties d'indépendance éditoriale</h2>
          <p>Notre engagement d'indépendance repose sur trois règles strictes :</p>
          <ol>
            <li><strong>Pas d'opérateurs clandestins :</strong> Aucune somme d'argent ne peut acheter la présence d'un opérateur non agréé par l'ANJ sur ce site.</li>
            <li><strong>Pas de manipulation du classement :</strong> L'ordre des tableaux est fondé sur des critères objectifs (numéros d'agrément, filières légales) et non sur le montant des commissions.</li>
            <li><strong>Neutralité des informations légales :</strong> Les données relatives aux suspensions, aux limites réglementaires et aux avertissements sanitaires sont publiées avec une rigueur absolue.</li>
          </ol>

          <h2>Balises techniques de conformité</h2>
          <p>Les liens partenaires commerciaux comportent systématiquement l'attribut standard <span class="mono">rel="sponsored noopener noreferrer"</span> conformément aux recommandations des moteurs de recherche et des régulateurs.</p>
        </div>`,
    },
    {
      path: "/mentions-legales/",
      title: "Mentions légales",
      description: "Mentions légales obligatoires conformes à la loi LCEN n° 2004-575 : identité de l'éditeur, directeur de publication, hébergeur et propriété intellectuelle.",
      body: `
        <p class="kicker">Mentions obligatoires</p>
        <h1>Mentions légales</h1>
        <p class="lede">En vertu de l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN), les informations d'identification suivantes sont portées à la connaissance des internautes :</p>
        <div class="prose">
          <h2>1. Éditeur du site</h2>
          <p>Le site Internet <strong>${name}</strong> (accessible à l'adresse <span class="mono">${esc(site.publicUrl || "https://www.operateursagrees.com")}</span>) est édité par :</p>
          <dl class="facts">
            <dt>Raison sociale / Identité</dt><dd>${legal}</dd>
            <dt>Numéro d'immatriculation / SIREN</dt><dd>${siren}</dd>
            <dt>Adresse du siège</dt><dd>${address}</dd>
            <dt>Courriel de contact</dt><dd><a href="mailto:${email}">${email}</a></dd>
            <dt>Directeur de la publication</dt><dd>${legal}</dd>
          </dl>

          <h2>2. Prestataire d'hébergement</h2>
          <p>Le site est hébergé techniquement par la société :</p>
          <p><strong>Vercel Inc.</strong><br>
          440 N Barranca Ave #4133<br>
          Covina, CA 91723, États-Unis<br>
          Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a></p>

          <h2>3. Nature du service</h2>
          <p>${name} est un portail de presse et d'information indépendant spécialisé dans le droit et l'actualité des jeux d'argent régulés en France. ${name} n'est ni un casino, ni un bookmaker, ni une salle de poker. Le site ne collecte aucun enjeu financier et n'intervient pas dans les relations contractuelles entre les joueurs et les opérateurs agréés.</p>

          <h2>4. Propriété intellectuelle</h2>
          <p>L'ensemble des contenus rédactionnels, chartes graphiques, codes sources et structures du site sont la propriété exclusive de l'éditeur. Les marques, logos et dénominations commerciales des opérateurs cités (Betclic, Winamax, Unibet, PMU, etc.) sont la propriété exclusive de leurs titulaires respectifs et sont reproduits sur ce site à titre purement informatif et référentiel.</p>
        </div>`,
    },
    {
      path: "/politique-de-confidentialite/",
      title: "Politique de confidentialité & RGPD",
      description: "Engagements de protection des données personnelles conformes au Règlement Général sur la Protection des Données (RGPD) et aux normes de la CNIL.",
      body: `
        <p class="kicker">Protection des données</p>
        <h1>Politique de confidentialité</h1>
        <p class="lede">Responsable du traitement : ${legal}. Adresse : ${address}. Courriel : ${email}. Notre portail applique une politique stricte de minimisation des données conforme au RGPD (Règlement UE 2016/679) et à la loi Informatique et Libertés.</p>
        <div class="prose">
          <h2>1. Données collectées et finalités</h2>
          <p>Notre site ne propose aucune création de compte utilisateur, ne commercialise aucun service payant et ne collecte aucune coordonnée bancaire. Les seules données traitées sont :</p>
          <ul>
            <li><strong>Données de contact :</strong> Lorsque vous nous envoyez un courriel à ${email}, nous traitons votre adresse email et l'historique de votre message dans le seul but de répondre à votre demande. Ces échanges sont conservés pour une durée maximale de 12 mois.</li>
            <li><strong>Préférence de confirmation d'âge :</strong> Lorsque vous validez la modale de majorité (18+), un paramètre local (<span class="mono">oa-age</span>) est stocké directement dans la mémoire de votre navigateur (localStorage). Cette information reste sur votre appareil et n'est jamais transmise à nos serveurs.</li>
            <li><strong>Journaux techniques serveur :</strong> L'hébergeur Vercel enregistre temporairement les adresses IP et requêtes HTTP pour assurer la sécurité et la prévention des attaques informatiques, conformément aux obligations légales.</li>
          </ul>

          <h2>2. Absence de traçage publicitaire invasif</h2>
          <p>Par défaut, ${name} n'installe aucun cookie publicitaire tiers tiers ni outil d'analyse comportementale requérant le consentement préalable selon les recommandations de la CNIL.</p>

          <h2>3. Vos droits au titre du RGPD</h2>
          <p>Conformément à la réglementation européenne, vous disposez d'un droit d'accès, de rectification, d'effacement et de limitation du traitement de vos données personnelles. Vous pouvez exercer ces droits en nous adressant un simple courriel à <a href="mailto:${email}">${email}</a>.</p>
          <p>Si vous estimez après nous avoir contactés que vos droits ne sont pas respectés, vous avez la faculté d'introduire une réclamation auprès de la Commission Nationale de l'Informatique et des Libertés (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>, 3 Place de Fontenoy, 75007 Paris).</p>
        </div>`,
    },
    {
      path: "/conditions-generales/",
      title: "Conditions Générales d'Utilisation (CGU)",
      description: "Conditions régissant la consultation et l'usage du portail d'information Opérateurs Agréés. Droits et responsabilités de l'utilisateur.",
      body: `
        <p class="kicker">Conditions contractuelles</p>
        <h1>Conditions Générales d'Utilisation</h1>
        <p class="lede">Les présentes conditions régissent l'accès et l'utilisation du site ${name}. La consultation du site implique l'acceptation pleine et entière des présentes dispositions.</p>
        <div class="prose">
          <h2>1. Accès au site et condition de majorité</h2>
          <p>Le contenu du site est exclusivement destiné aux personnes physiques majeures (âgées de 18 ans révolus au jour de la consultation). Si vous êtes mineur, vous êtes prié de quitter immédiatement le site.</p>

          <h2>2. Responsabilité et exhaustivité des informations</h2>
          <p>Les informations publiées sur ${name} sont fournies à titre purement indicatif et documentaire. Bien que nous apportions le plus grand soin à la mise à jour des agréments ANJ et des conditions d'offres des opérateurs, l'éditeur ne saurait être tenu responsable d'erreurs, d'omissions ou de modifications intervenues sur les sites tiers.</p>
          <p>Les règlements officiels, les conditions générales et les politiques de jeu responsable de chaque opérateur agréé prévalent toujours sur les résumés fournis sur ce portail.</p>

          <h2>3. Absence de prestation de jeux d'argent</h2>
          <p>L'utilisateur reconnaît expressément que ${name} n'est pas un opérateur de jeux. Aucun pari, aucun dépôt financier et aucun jeu ne peuvent être réalisés sur ce site. Tout litige relatif à un pari ou à un compte de jeu doit être adressé exclusivement au service client de l'opérateur concerné ou au Médiateur des jeux en ligne de l'ANJ.</p>

          <h2>4. Droit applicable et juridiction compétente</h2>
          <p>Les présentes CGU sont soumises au droit français. Tout différend relatif à la validité ou à l'interprétation des présentes sera soumis aux tribunaux compétents dans le ressort du siège de l'éditeur, sous réserve des dispositions d'ordre public protectrices des consommateurs.</p>
        </div>`,
    },
    {
      path: "/questions-frequentes/",
      title: "Foire Aux Questions (FAQ)",
      description: "Réponses aux questions les plus fréquentes sur les agréments ANJ, les paris sportifs et hippiques légaux, le poker et la protection des joueurs en France.",
      body: `
        <p class="kicker">FAQ</p>
        <h1>Questions fréquentes</h1>
        <p class="lede">Retrouvez les réponses synthétiques de notre équipe juridique et éditoriale sur le fonctionnement des jeux d'argent en ligne régulés en France.</p>
        <div class="faq">
          <details>
            <summary>Peut-on parier ou jouer de l'argent sur ce site ?</summary>
            <p>Non. ${name} est un guide d'information indépendant. Nous n'acceptons aucune mise, n'ouvrons aucun compte de jeu et n'encaissons aucun paiement. Nous présentons uniquement des fiches factuelles sur les opérateurs titulaires d'un agrément de l'ANJ.</p>
          </details>
          <details>
            <summary>Comment reconnaître un site de paris légal en France ?</summary>
            <p>Un site légal en France possède impérativement un agrément délivré par l'Autorité Nationale des Jeux (ANJ), utilise une adresse web se terminant par « .fr », affiche le logo officiel de l'ANJ ainsi que le message sanitaire obligatoire de mise en garde contre l'addiction avec le numéro 09 74 75 13 13.</p>
          </details>
          <details>
            <summary>Pourquoi n'y a-t-il pas de jeux de casino (roulette, slots) sur les sites agréés français ?</summary>
            <p>La loi française n° 2010-476 n'autorise en ligne que les paris sportifs, les paris hippiques et le poker. Les machines à sous et jeux de table virtuels de casino en ligne ne sont pas légalisés en France afin de protéger les joueurs contre les risques élevés d'addiction.</p>
          </details>
          <details>
            <summary>Comment est déterminé l'ordre des opérateurs sur Opérateurs Agréés ?</summary>
            <p>L'ordre par défaut repose sur le numéro d'agrément officiel délivré chronologiquement par l'ANJ ou sur l'ordre alphabétique. Cet ordonnancement est strictement objectif et ne dépend pas des accords commerciaux.</p>
          </details>
          <details>
            <summary>Qu'est-ce qu'un freebet (pari gratuit) chez un bookmaker français ?</summary>
            <p>En France, les bonus de bienvenue sont généralement octroyés sous forme de « freebets » (crédits de jeu non retirables). Lorsque vous jouez un freebet et gagnez, seul le gain net est crédité sur votre solde en argent réel retirable, la mise initiale en freebet n'étant pas restituée.</p>
          </details>
          <details>
            <summary>Comment s'interdire de jouer sur tous les sites français ?</summary>
            <p>Il suffit d'effectuer une demande officielle sur le site de l'ANJ (<a href="https://interdictiondejeux.anj.fr" target="_blank" rel="noopener noreferrer">interdictiondejeux.anj.fr</a>). Cette démarche confidentielle est valable 3 ans minimum et bloque immédiatement l'accès à tous les sites agréés, casinos terrestres et jeux en ligne de la FDJ et du PMU.</p>
          </details>
          <details>
            <summary>Un mineur peut-il s'inscrire chez un opérateur agréé ANJ ?</summary>
            <p>Absolument pas. La législation française interdit strictement les jeux d'argent aux personnes de moins de 18 ans. Chaque opérateur a l'obligation légale de contrôler la pièce d'identité et le compte bancaire de chaque nouvel inscrit.</p>
          </details>
        </div>`,
      schema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Peut-on parier ou jouer de l'argent sur ce site ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Non. Licence Claire est un guide d'information indépendant. Nous n'acceptons aucune mise, n'ouvrons aucun compte de jeu et n'encaissons aucun paiement.",
            },
          },
          {
            "@type": "Question",
            name: "Comment reconnaître un site de paris légal en France ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Un site légal en France possède impérativement un agrément délivré par l'Autorité Nationale des Jeux (ANJ), utilise une adresse web en .fr et affiche le message légal avec le 09 74 75 13 13.",
            },
          },
          {
            "@type": "Question",
            name: "Pourquoi n'y a-t-il pas de jeux de casino (roulette, slots) sur les sites agréés français ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La loi française n° 2010-476 n'autorise en ligne que les paris sportifs, les paris hippiques et le poker. Les machines à sous et roulettes virtuelles ne font l'objet d'aucun agrément légal en France.",
            },
          },
          {
            "@type": "Question",
            name: "Comment est déterminé l'ordre des opérateurs sur Opérateurs Agréés ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "L'ordre par défaut repose sur le numéro d'agrément officiel délivré chronologiquement par l'ANJ ou sur l'ordre alphabétique. Cet ordonnancement est strictement objectif et ne dépend pas des accords commerciaux.",
            },
          },
        ],
      },
    },
    {
      path: "/a-propos/",
      title: "À propos d'Opérateurs Agréés",
      description: "Présentation de notre mission d'intérêt général : vulgariser le droit des jeux d'argent en France et orienter les joueurs vers l'offre légale ANJ.",
      body: `
        <p class="kicker">Présentation</p>
        <h1>À propos</h1>
        <p class="lede">${name} est un observatoire éditorial indépendant dédié à la clarté et à la conformité du marché des jeux d'argent en ligne en France.</p>
        <div class="prose">
          <p>Face à la prolifération de publicités agressives, d'offres trompeuses et de casinos illégaux domiciliés offshore, ${name} a été conçu pour apporter une information neutre, vérifiée et juridiquement irréprochable au public français.</p>

          <h2>Notre ligne de conduite</h2>
          <ul>
            <li><strong>Rigueur documentaire :</strong> Nous confrontons chaque donnée (entité juridique, numéro d'agrément, filières ouvertes) au registre public de l'Autorité Nationale des Jeux (ANJ).</li>
            <li><strong>Protection du consommateur :</strong> Nous rappelons inlassablement que le jeu d'argent n'est pas un moyen de gagner de l'argent et nous mettons en valeur les dispositifs officiels d'aide (Joueurs Info Service, interdiction de jeux).</li>
            <li><strong>Clarté sans fard :</strong> Pas de faux témoignages, pas de promesses de gains garantis, pas de notes arbitraires achetées par les marques.</li>
          </ul>

          <p>Pour toute question ou suggestion d'amélioration, contactez notre rédaction via notre <a href="/contact/">page de contact</a>.</p>
        </div>`,
    },
    {
      path: "/contact/",
      title: "Contact & Demande de rectification",
      description: "Formulaire et coordonnées pour contacter l'équipe éditoriale d'Opérateurs Agréés pour une correction factuelle ou une question réglementaire.",
      body: `
        <p class="kicker">Équipe éditoriale</p>
        <h1>Contact</h1>
        <p class="lede">Pour toute demande d'information, remarque ou signalement d'une erreur factuelle sur une fiche opérateur, vous pouvez écrire à notre rédaction à l'adresse : <a href="mailto:${email}">${email}</a>.</p>
        <div class="prose">
          <h2>Modalités de traitement des signalements</h2>
          <p>Si vous nous signalez une modification relative à un agrément ANJ ou une adresse officielle, merci de bien vouloir mentionner l'URL de la page concernée et la référence correspondante sur le site de l'ANJ.</p>

          <h2>Ce que nous ne pouvons pas traiter</h2>
          <p>Veuillez noter que ${name} n'est pas un opérateur de jeux :</p>
          <ul>
            <li>Ne transmettez jamais d'identifiants, mots de passe, justificatifs d'identité ou coordonnées bancaires.</li>
            <li>Les litiges relatifs aux paiements de gains, validations de comptes ou litiges de paris doivent être soumis directement au support client de l'opérateur agréé concerné.</li>
            <li>En cas de litige non résolu avec un opérateur, vous pouvez saisir gratuitement le Médiateur des jeux en ligne de l'ANJ via <a href="https://anj.fr/le-mediateur-des-jeux-en-ligne" target="_blank" rel="noopener noreferrer">le site du médiateur ANJ</a>.</li>
            <li>Pour toute détresse liée au jeu : contactez Joueurs Info Service au <strong>09 74 75 13 13</strong>.</li>
          </ul>
        </div>`,
    },
  ];

  return pages;
}
