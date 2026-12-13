# Niani Kids 1.7.0 — préparation et critères de sortie

## État de départ vérifié sur `main`
- Version déclarée : `1.6.0`; Android `versionCode: 7`.
- Dernier commit examiné : `cb9745f439b3e0c7ddcb0cf6792aca694a68e038` (8 décembre 2026).
- Le catalogue de chansons WordPress est la source de référence. L'application charge le catalogue distant, conserve une copie JSON dans AsyncStorage et garde le catalogue local comme solution de repli.
- La bibliothèque possède déjà recherche, filtres par catégorie, langue et favoris.
- Les favoris, la langue, les étoiles, le dernier contenu ouvert et les ateliers sont persistés localement.
- Le lecteur audio gère lecture/pause, progression, sauts de dix secondes et nouvelle tentative après échec de chargement.
- Les workflows qualité vérifient notamment Expo, TypeScript, les traductions, le contenu, les validations audio et l'export Android.

## Objectif de la prochaine version
Améliorer la fiabilité de l'écoute et la qualité de l'expérience familiale sans casser la synchronisation WordPress, les contenus approuvés, les favoris ni les parcours existants.

## Travaux fonctionnels à réaliser
- [ ] Audio : vérifier et corriger la gestion des interruptions (appel, notification audio externe, changement d'application, verrouillage écran) sur Android.
- [ ] Audio : définir un comportement cohérent de reprise après interruption et de fermeture/réouverture de la fiche; ne jamais reprendre le son automatiquement sans action explicite de l'utilisateur.
- [ ] Audio : tester les états de chargement, mise en mémoire tampon, erreur réseau, nouvelle tentative et fin de piste.
- [ ] Hors connexion : distinguer clairement le cache des métadonnées du téléchargement réel des MP3. Ne pas afficher une piste comme disponible hors ligne si son fichier n'a pas été téléchargé et vérifié.
- [ ] Hors connexion : si le téléchargement est retenu, définir une gestion parentale de l'espace de stockage, de la suppression et de l'état du téléchargement avant d'implémenter l'interface.
- [ ] Bibliothèque : conserver les filtres et la recherche actuels; vérifier les cas combinés, les listes vides et les nouveaux contenus du catalogue distant.
- [ ] Catalogue : contrôler l'association titre/paroles/audio/visuel et préserver les contrôles de validation des droits et de langue.
- [ ] Français/Wolof : maintenir les clés synchronisées et distinguer une traduction provisoire d'un contenu relu et validé par un locuteur compétent.
- [ ] Accessibilité : vérifier TalkBack, libellés/états des commandes, tailles de texte agrandies, contrastes et zones tactiles.
- [ ] Sécurité famille : vérifier les liens externes, le parcours parental, la politique de confidentialité et les déclarations Google Play Families/Data safety.

## Tests automatisés obligatoires
- [ ] `npm ci`
- [ ] `npx expo install --check`
- [ ] `npx tsc --noEmit`
- [ ] `npm run test:favorites`
- [ ] `node scripts/validate-translations.mjs`
- [ ] `node scripts/validate-content.mjs`
- [ ] `node scripts/audit-wolof-content.mjs`
- [ ] `node scripts/audit-wolof-program.mjs`
- [ ] `node scripts/validate-audio-catalog.mjs`
- [ ] `node scripts/validate-release-metadata.mjs`
- [ ] `npx expo export --platform android`

## Tests manuels Android obligatoires
- [ ] Appareil réel : ouverture, navigation, retour, fermeture et relance.
- [ ] Lecture : pause/reprise, fin de piste, interruption par appel, retour d'une autre application et verrouillage écran.
- [ ] Réseau : Wi-Fi, données mobiles, coupure pendant le chargement et retour de connexion.
- [ ] Catalogue : première ouverture en ligne, ouverture hors ligne après synchronisation, cache absent/corrompu et actualisation.
- [ ] Favoris/langue/progression : persistance après redémarrage.
- [ ] TalkBack et tailles de texte système agrandies.
- [ ] Liens externes et contrôle parental.
- [ ] Installation propre et mise à jour depuis la version précédente.

## Politique de livraison
- Ne pas modifier ni republier les masters, paroles ou fiches validés dans le cadre de ce chantier.
- Ne pas incrémenter `app.json`, `package.json`, `package-lock.json` ou Android `versionCode` avant que les changements fonctionnels destinés à la 1.7.0 soient intégrés et que la CI passe.
- Ne pas fusionner une PR avec des échecs CI, des erreurs de type, des régressions de catalogue ou un risque sur les droits audio.
- Un APK de test n'est pas une version Play Store. La signature de production et les exigences Google Play Families doivent être vérifiées séparément.
- Après fusion, produire un APK depuis le commit exact, relever son SHA-256 et faire valider l'installation sur un appareil Android réel avant toute diffusion.

## État
Cette PR établit les critères de sortie et la base d'audit. Elle ne prétend pas que les fonctions audio/hors connexion décrites comme travaux à réaliser sont déjà livrées, ni que la version 1.7.0 est prête à publier.
