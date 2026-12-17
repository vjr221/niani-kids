# Niani Kids — Sprint 1 : navigation et parcours

Date : 17 décembre 2026
Branche : `redesign/2026-12-niani-kids`
Périmètre : application mobile uniquement, sans publication sur la branche `main`.

## Objectif

Simplifier l'accès aux espaces principaux pour les enfants et leurs parents, tout en conservant les fonctionnalités existantes et les routes secondaires.

## Navigation principale cible

1. **Accueil** — découverte, personnages, contenus récents et accès aux vidéos.
2. **Chanter** — catalogue des comptines et chansons validées.
3. **Écouter** — histoires et berceuses, avec filtres dédiés.
4. **Jouer** — jeux, exploration et ateliers parent-enfant.
5. **Parents** — ressources, sécurité, informations légales et accès aux plateformes externes avec contrôle adulte.

## Routes secondaires à conserver

- Vidéos : accessible depuis l'accueil et les parcours de découverte.
- Explorer : accessible depuis Jouer.
- Atelier : accessible depuis Jouer.
- Favoris : accessible depuis les espaces de contenu.
- Bibliothèque : conserver le nom de route existant pour ne pas casser les liens internes, même si le libellé visible devient « Chanter ».

## Règles de réalisation

- Ne pas supprimer de contenus, identifiants, chansons, paroles, favoris ou masters audio.
- Conserver les règles d'approbation audio, de droits et de validation linguistique Wolof.
- Ne pas publier les titres encore en attente de validation éditoriale.
- Garder le français et le wolof.
- Préserver les contrôles parentaux avant l'ouverture des plateformes externes.
- Ne pas prétendre qu'un mini-lecteur, un historique ou un mode hors ligne existe tant que la fonctionnalité n'est pas réellement implémentée et testée.
- Ne pas modifier la version Android ni lancer de release pendant ce sprint.

## Validation obligatoire

- Contrôle TypeScript.
- Tests des favoris et de persistance.
- Audit de contenu Wolof.
- Vérification de toutes les navigations internes vers les routes renommées ou déplacées.
- Vérification des cinq onglets sur petit écran Android.
- Contrôle TalkBack, tailles de texte et zones tactiles.
- Vérification du lecteur audio, des interruptions et du retour entre onglets.
- Build Android de prévisualisation sur la branche de refonte uniquement.

## Déploiement

Aucune fusion vers `main`, aucun changement WordPress en production et aucune publication APK avant validation des contrôles et revue sur appareil Android.
