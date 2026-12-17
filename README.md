# Niani Kids — application mobile
**Niani Kids — Les petites mélodies d’Afrique** est une application Expo / React Native / TypeScript pour les enfants de 0 à 6 ans, à utiliser avec un adulte.

## Modules
- Accueil ludique : Samba, Awa et Bobo forment le trio principal; le Baobab est une mascotte-guide distincte qui ouvre les contes et les découvertes culturelles. Sa carte mène à l’histoire « Le secret du Baobab ».
- Bibliothèque : comptines, berceuses, apprentissages et histoires.
- Jeux interactifs : couleurs, dénombrement, gestes pour la nature, étoiles de récompense enregistrées localement.
- Ateliers parent-enfant : arts, rythme, baobab des gentillesses, conte en images, danse.
- Favoris enregistrés sur l'appareil.
- Espace Parents avec accès aux chaînes officielles.
- Interface français/wolof; les paroles publiées suivent les fiches WordPress, et les champs wolof restent soumis à validation éditoriale.
- GitHub Actions pour les contrôles TypeScript et qualité, la construction Android et la publication d’APK de prévisualisation.

## Environnement Node.js
La branche de correction des dépendances requiert Node.js 22 ou supérieur, notamment pour utiliser `tar` 8.0.2 qui corrige les avis de sécurité récents. Utiliser Node.js 22 LTS pour installer les dépendances, lancer Expo et exécuter les builds locaux.

## Démarrer
```bash
npm install
npx expo start
```
Installe Expo Go sur le téléphone puis scanne le QR code.

## Identité graphique
- Le logo officiel transparent `assets/a_clean_graphic_png_logo_on_a_transparent_backgrou.png` est utilisé dans l'en-tête et configuré comme icône de l'application, icône adaptative Android et image du splash screen.
- Le splash screen utilise le fond crème `#FFF7D6` et le logo en mode `contain` pour éviter de le recadrer.
- Vérifier le rendu final de l'icône sur un appareil Android réel et les masques adaptatifs avant publication.
- Les références de marque officielles sont dans la médiathèque Niani Kids : logo circulaire avec bordure jaune, logo 3D typographique, planches de personnages et storyboard du village. Les quatre personnages sont définis ainsi : Samba (sweat bleu et cheveux courts bouclés), Awa (longues tresses avec perles colorées et tenue d'inspiration sénégalaise), Bobo (casquette rouge à l'envers, tee-shirt jaune), Baobab (arbre vivant sage). Ajouter les fichiers individuels optimisés dans `assets/characters/` quand les PNG séparés sont disponibles; ne pas découper automatiquement une planche d'illustrations pour en faire des personnages sans vérification.

## Contenus
Le catalogue mobile reprend les fiches chansons publiées sur WordPress. Les masters audio restent soumis à leur statut de validation avant lecture. Les paroles wolof doivent être validées par un locuteur natif. Relier chaque fiche à sa vidéo YouTube exacte avant publication.

## Sécurité et publication
- Ajouter une politique de confidentialité publique et une adresse de contact.
- Vérifier le parcours des liens externes, les règles Google Play Families et les obligations applicables aux applications pour enfants.
- Tester avec des enfants uniquement sous supervision et sans collecter de données personnelles.
- Configurer EAS Build et les secrets nécessaires pour produire un APK/AAB signé.
- Le pipeline actuel construit et vérifie un APK signé avec la clé de debug Gradle, puis publie l’APK et son empreinte SHA-256 dans GitHub Releases. Cette signature convient aux tests et à l’installation directe, mais pas à Google Play ; une clé de production distincte sera nécessaire pour le Play Store.

## Chaînes
- YouTube: https://www.youtube.com/@nianikids
- TikTok: https://www.tiktok.com/@niani.kids

## Accessibilité et validation
- Les contrôles interactifs doivent annoncer leur fonction et leur état à TalkBack.
- Vérifier l'affichage avec les tailles de texte système agrandies et sur petits écrans Android.
- Garder des cibles tactiles confortables, avec un libellé explicite pour les boutons à icône.
- Les activités sont prévues avec un adulte; adapter le matériel à l'âge et ne jamais laisser un tout-petit sans surveillance.
- Avant publication : valider les traductions wolof, les liens externes, la politique de confidentialité et le parcours Google Play Families.

## Build Android sans EAS
Le workflow `.github/workflows/android-gradle-apk.yml` construit l'APK avec Expo Prebuild et Gradle, vérifie sa signature et publie l'APK ainsi que son SHA-256 dans une GitHub Release. La signature debug Gradle convient aux tests et à l'installation directe, mais pas à la publication Google Play.

## Version Android disponible : 1.6.0
- Version Android : `1.6.0` (versionCode `7`).
- Dernière release : [Niani Kids Android v1.6.0](https://github.com/vjr221/niani-kids/releases/tag/android-v1.6.0-604e535).
- APK direct : environ 76,7 Mo ; empreinte SHA-256 publiée avec l’APK dans la release.
- La signature actuelle est une signature de debug destinée à l’installation directe et aux tests ; elle ne remplace pas une clé de signature de production pour Google Play.
- Les paroles et fichiers audio ne sont pas remplacés sans correspondance éditoriale vérifiée avec la fiche WordPress et le master validé.

## Préparation 1.7.0
Voir [la checklist de préparation et de validation 1.7.0](docs/release-1.7.0-readiness.md). La version et le versionCode ne seront augmentés qu'après intégration des changements fonctionnels et validation CI.
