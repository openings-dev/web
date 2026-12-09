# Politique de confidentialité

_Date d’entrée en vigueur : 9 décembre 2026_

Openings facilite la recherche d’offres d’emploi tech publiques. Cette politique s’applique au site et à l’application mobile Openings et explique les informations qu’ils affichent, ce qu’ils enregistrent sur votre appareil et dans quels cas ils se connectent à des services externes.

## 1. Données publiques affichées par Openings

Openings lit les données publiques publiées par le dépôt `openings-dev/data-pipeline`. Une annonce peut inclure son titre, sa description, son extrait, ses tags, le lieu de travail, des informations de rémunération, des dates, l’URL de la source, le dépôt et l’identité de la communauté.

Openings affiche également les informations publiques du compte GitHub associé à une annonce, notamment le nom de l’auteur, son identifiant et l’URL de son avatar. Openings déduit le lien vers le profil GitHub à partir de l’identifiant public. Les pages de profil des auteurs sont générées à partir de ces enregistrements publics. Elles ne signifient pas qu’Openings a vérifié la personne, l’organisation ou l’employeur affiché, qu’il les représente ou qu’il y est affilié.

## 2. Préférences enregistrées sur votre appareil

Openings enregistre la langue, le thème, les offres enregistrées et consultées, les préférences de découverte et vos choix d’analyse et de notifications dans le stockage local du navigateur ou de l’appareil mobile. Ces données restaurent l’expérience choisie et ne créent pas de compte. Elles y restent jusqu’à leur modification, à l’effacement des données du site ou de l’app, ou à la désinstallation de l’application.

Dans l’application mobile, les identifiants des auteurs bloqués sont enregistrés uniquement sur votre appareil pour masquer leurs offres, y compris les offres enregistrées. Vous pouvez débloquer les auteurs dans le menu de navigation sans supprimer les offres enregistrées. Les identifiants des auteurs bloqués ne sont pas envoyés comme données d’analyse.

## 3. Suivi technique et analyse facultative

Lorsqu’il est configuré, Sentry reçoit des erreurs techniques assainies pour aider au diagnostic. Les apps Android et iOS utilisent aussi Firebase Crashlytics pour les rapports automatiques de plantages natifs. Openings désactive la collecte par défaut des données personnelles et l’enregistrement de session et n’envoie pas intentionnellement les recherches, le contenu des offres, les corps de requête, les cookies, les identités utilisateur ou les paramètres d’URL. Les services de diagnostic peuvent recevoir les informations techniques sur l’app, l’appareil, le système, la version et le plantage nécessaires pour identifier un problème.

Sur iOS, à partir de la version 0.1.1 build 3, la collecte par Mixpanel et Firebase Analytics est désactivée. Aucune demande de consentement ni option d’analyse n’est affichée et un choix antérieur ne peut pas les activer. Les notifications, Remote Config et les diagnostics de plantage restent distincts. Les choix Mixpanel décrits ci-dessous concernent le site et l’application Android.

L’analyse du produit avec Mixpanel reste désactivée jusqu’à votre accord explicite. Il reçoit alors une liste limitée d’événements anonymes, comme la dimension d’un filtre, une tranche de résultats, l’identifiant d’une offre ou l’ouverture de la source d’origine. Il ne reçoit ni texte de recherche, ni contenu d’offre, ni adresse e-mail, ni URL complète, ni position déduite de l’IP, ni page vue automatique, ni autocapture, ni enregistrement de session.

Cette page contrôle l’analyse du site dans ce navigateur. Dans l’application Android, utilisez « Analyse facultative » dans le menu de navigation pour autoriser ou désactiver l’analyse. Ces choix sont indépendants. La désactivation arrête l’envoi des événements du produit et réinitialise l’identité locale d’analyse sans supprimer les offres enregistrées ni les autres préférences. Elle ne supprime pas les événements déjà reçus par le service d’analyse.

Dans l’application mobile, OneSignal est initialisé avec un consentement obligatoire. Openings n’active le traitement des notifications qu’après votre accord dans l’application. Leur affichage nécessite également l’autorisation du système d’exploitation ; ces contrôles sont distincts. OneSignal peut alors traiter un identifiant de l’appareil ou de l’installation ainsi que les informations de livraison ou d’interaction nécessaires au fonctionnement des notifications. Vous pouvez les désactiver dans les réglages de l’appareil.

Les apps Android et iOS utilisent Firebase Remote Config pour obtenir les paramètres de compatibilité et de mise à jour. Firebase traite les données techniques d’installation et de connexion nécessaires à ce service.

Les questions sur le suivi ou l’analyse peuvent être envoyées à support@openings.dev.

## 4. Requêtes externes et liens

Le site lit son index public d’offres depuis des fichiers bruts hébergés par GitHub. Lorsqu’un avatar est disponible, votre navigateur demande l’URL de l’image distante incluse dans les données publiques ; cette image peut être hébergée par GitHub ou par un autre domaine. L’ouverture d’une annonce, d’un dépôt, d’un profil, d’une discussion ou de tout autre lien externe vous conduit vers le service de destination, qui traite la requête selon ses propres conditions et sa propre politique de confidentialité.

## 5. Utilisation des données

Openings utilise les enregistrements publics ci-dessus pour proposer la recherche, les filtres, les pages de communauté, les pages d’auteur, le détail des offres et des liens vers chaque source d’origine. Openings n’accepte pas les candidatures, ne crée pas de comptes candidats et ne vérifie pas les employeurs ni les annonces.

## 6. Questions, corrections et demandes de retrait

Si des informations publiques sont inexactes ou doivent être retirées de l’index, utilisez le [formulaire de correction ou de retrait de contenu](https://github.com/openings-dev/web/issues/new?template=content_correction.yml) ou écrivez à support@openings.dev. Indiquez l’URL Openings concernée et l’URL de la source d’origine afin que les contributeurs puissent examiner la demande.

Les informations que vous choisissez d’envoyer par e-mail ou via GitHub sont traitées par ce canal afin que les contributeurs puissent répondre à votre demande. N’incluez pas d’informations personnelles sensibles qui ne sont pas nécessaires à la demande.

## 7. Évolution et conservation des données

Les informations relatives aux offres et aux auteurs évoluent lorsque leur source publique et les données Openings publiées évoluent. Les préférences de thème et de langue restent dans votre navigateur jusqu’à ce que vous les modifiiez ou effaciez le stockage local.

## 8. Sécurité

Les vulnérabilités de sécurité doivent être signalées de manière privée à security@openings.dev, plutôt que dans une issue publique. Les délais de réponse peuvent varier, car le projet est maintenu par des contributeurs.

## 9. Mises à jour de cette politique

Cette politique peut évoluer lorsque le produit ou le traitement de ses données évolue. La date d’entrée en vigueur en haut de la page identifie la version actuellement publiée.
