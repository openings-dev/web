# Référence des fichiers de données publics

Le front-end d’openings.dev lit des fichiers JSON statiques publiés par le dépôt `openings-dev/data-pipeline` via les URL de contenu brut de GitHub. Il ne propose pas de service applicatif ni de route locale `/api/opportunities`.

Ces fichiers forment un contrat de données public. Un client doit vérifier la réponse HTTP et la version du schéma avant d’utiliser son contenu.

## URL de base

```txt
https://raw.githubusercontent.com/openings-dev/data-pipeline/main/snapshots/opportunities
```

Le catalogue des dépôts se trouve sous une seconde base :

```txt
https://raw.githubusercontent.com/openings-dev/data-pipeline/main
```

## Fichiers principaux

```txt
api/manifest.json
api/order/recent.json
api/page-lookup.json
api/pages/page-0001.json
api/jobs/<bucket>.json
api/job-ids.json
api/aliases.json
api/visibility.json
api/source-licenses.json
api/status.json
api/facet-index.json
api/search-index.json
index.json
countries/<country-code>/index.json
countries/<country-code>/repositories/<repository-slug>.json
```

## Lire le fichier manifeste

`api/manifest.json` est le point d’entrée du jeu de données. Le schéma actuel est la version `6`.

```ts
const baseUrl =
  "https://raw.githubusercontent.com/openings-dev/data-pipeline/main/snapshots/opportunities";

async function readJson(path: string) {
  const response = await fetch(`${baseUrl}/${path}`);

  if (!response.ok) {
    throw new Error(`Impossible de charger ${path} (${response.status})`);
  }

  return response.json();
}

const manifest = await readJson("api/manifest.json");

if (manifest.schemaVersion !== 6) {
  throw new Error(`Version de schéma non prise en charge : ${manifest.schemaVersion}`);
}
```

Le fichier manifeste contient :

- `generatedAt` : date de génération des fichiers. Elle ne garantit pas qu’une offre soit encore ouverte.
- `schemaVersion` : version du contrat JSON.
- `pageSize` : nombre maximal d’offres par fichier de page.
- `dataHash` : empreinte du contenu publié, utile pour détecter un changement de données.
- `totals` : totaux pour `openOpportunities`, `pages`, `repositories`, `countries` et `regions`.
- `files` : chemins relatifs vers `facets`, `pageLookup`, `search`, `jobIds` et `order`.
- `facets` : nombres par dépôt, région, pays, tag et auteur, ainsi que `authorLabels`.
- `pages` : liste ordonnée des fichiers de page avec leur numéro et leur nombre d’éléments.

## Charger une liste

Utilisez le chemin `manifest.files.order` pour obtenir les identifiants classés du plus récent au plus ancien. `manifest.files.pageLookup` associe ensuite chaque identifiant au fichier de page qui le contient.

```ts
const [order, lookup] = await Promise.all([
  readJson(manifest.files.order),
  readJson(manifest.files.pageLookup),
]);

const firstId = order.ids[0];
const pageFile = lookup.pageLookup[firstId];
const page = await readJson(pageFile);
```

Pour parcourir les pages sans partir d’un identifiant, utilisez directement `manifest.pages` :

```ts
const firstPage = await readJson(manifest.pages[0].file);
```

## Charger le détail d’une offre

`api/job-ids.json` répertorie les identifiants disponibles. Les enregistrements détaillés sont regroupés à partir des deux premiers caractères qui suivent le préfixe `gh_`.

```ts
const id = firstId;
const bucket = id.replace(/^gh_/, "").slice(0, 2);
const details = await readJson(`api/jobs/${bucket}.json`);
const item = details.items[id];
const opportunity = item?.issueState === "open" &&
  item.factualVersion === 1 && !item.publicationHold ? item : null;
```

## Catalogue des dépôts

Le catalogue utilisé pour valider le filtre par dépôt est publié à cette adresse :

```txt
https://raw.githubusercontent.com/openings-dev/data-pipeline/main/src/modules/catalog/repositories.json
```

## Règles d’utilisation du contrat

`api/job-ids.json` répertorie les offres actives. `api/aliases.json` associe les doublons à l’identifiant principal. Les fichiers par dépôt peuvent contenir des données de suivi minimales pour les issues closes ou suspendues. Ignorez les enregistrements avec `publicationHold: true` ou dont `issueState` diffère de `open`.

Utilisez les enregistrements `factualVersion: 1` de l’index courant. Affichez `description` et `excerpt` en texte brut avec un lien vers la source. Ne rétablissez pas la description originale, la rémunération, les coordonnées personnelles ni les offres retirées à partir d’une version précédente.

- Traitez les fichiers comme des ressources statiques pouvant être mises en cache.
- Utilisez `dataHash` pour savoir si le contenu a changé et `generatedAt` pour connaître l’heure de génération.
- Ne déduisez pas de `generatedAt` qu’une offre est encore disponible.
- Conservez le lien de source de chaque annonce. La source d’origine permet de vérifier les informations actuelles et la marche à suivre.
- Prévoyez un comportement explicite en cas d’erreur HTTP ou de version de schéma inconnue.

## Assistance

Pour toute question sur le contrat de données, écrivez à [support@openings.dev](mailto:support@openings.dev).

Pour demander une [correction ou un retrait](https://openings.dev/copyright/), envoyez l’URL ou l’identifiant de l’offre à [support@openings.dev](mailto:support@openings.dev). Évitez de publier des données personnelles ou la description d’origine dans une issue publique.
