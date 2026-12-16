# Méthodologie des données

## Objectif et périmètre

Openings indexe les postes ouverts publiés dans les issues publiques de communautés GitHub sélectionnées. Le résumé peut indiquer le poste, l’entreprise, le lieu, le mode de travail et les technologies. L’index exclut la description d’origine, la rémunération et les coordonnées personnelles.

## Sources admissibles

Une source doit être un dépôt public dont les issues servent volontairement à publier des emplois. Chaque source est examinée avant son ajout. Si le dépôt utilise des labels d’emploi, seuls ceux configurés sont collectés ; un tableau dédié peut l’être sans labels. L’inclusion ne constitue pas une recommandation.

## Fréquence de synchronisation et état de l’issue

Les sources sont consultées toutes les trois heures. Les offres closes, indisponibles ou suspendues quittent l’index public après vérification. Une offre dont l’issue reste inchangée pendant plus de 90 jours est masquée. Les pannes et les limites de GitHub peuvent retarder la mise à jour. `/status` présente la dernière synchronisation réussie, les totaux, l’activité récente et l’historique sur 30 jours.

## Géographie

La géographie de la source et celle de l’emploi sont distinctes. Le pays de la communauté ne prouve pas le lieu du poste. Pays, ville, subdivision, mode de travail et restrictions à distance viennent de champs explicites ou d’inférences prudentes. Sans preuve suffisante, la valeur reste inconnue. « À distance » ne signifie pas automatiquement mondial.

## Taxonomie

Les étiquettes proviennent d’un vocabulaire contrôlé couvrant les spécialités, les technologies, le niveau, les contrats, les modes de travail et les langues. L’index exclut les libellés libres et les notes de modération.

## Regroupement des doublons

Les publications ne sont regroupées qu’avec des preuves fortes : même URL précise de candidature ou signaux normalisés stables. Pages d’accueil, index de carrières, articles et documentation génériques ne suffisent pas. Une offre canonique conserve tous les liens sources. Les heuristiques peuvent encore manquer ou mal regrouper des cas limites.

## Fraîcheur

L’âge part de la publication d’origine lors de la génération du snapshot. Jusqu’à 30 jours : `fresh` ; de 31 à 90 : `aging` ; au-delà : `stale`. Les filtres 7, 30 et 90 jours utilisent le même horodatage. Une date récente ne garantit pas que l’offre soit ouverte.

## Provenance des champs

Pour le lieu, le niveau et le mode de travail, `declared` désigne une donnée explicite de la source, `inferred` une déduction et `unknown` un manque d’information.

## Liens de candidature

Openings peut vérifier la destination d’un lien de candidature et suivre les liens raccourcis avant publication. Un résultat incertain peut entraîner la suspension de l’offre. Un lien accessible ne garantit pas que l’entreprise accepte encore des candidatures.

## Corrections et assistance

Pour demander une [correction ou un retrait](https://openings.dev/copyright/), envoyez l’URL ou l’identifiant de l’offre à [support@openings.dev](mailto:support@openings.dev). Évitez de publier des données personnelles ou la description d’origine dans une issue publique.

## Confidentialité et observabilité

Sentry reçoit des erreurs techniques nettoyées, sans données personnelles par défaut, replay, en-têtes bruts ni messages bruts du pipeline. Mixpanel ne charge qu’après consentement explicite et reçoit une liste restreinte d’événements. Nous ne collectons ni autocapture, ni enregistrement, ni recherche brute, ni e-mails, ni URL complètes, ni profils publicitaires. Préférences et favoris restent dans le stockage local.

## Limites et autorité

L’issue GitHub d’origine fait foi pour les détails de l’offre et les consignes de candidature. L’index peut contenir des erreurs ou refléter les modifications avec retard. Openings ne vérifie pas les employeurs et ne garantit aucun résultat.
