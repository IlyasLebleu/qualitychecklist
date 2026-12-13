# wp-checklist-qualite — spec (v0, à valider)

## But

Userscript Wikipédia qui, sur un article publié, affiche une checklist critère par critère du label visé (Bon article, Article de qualité), avec un avancement par critère et les passages précis qui posent problème.

Cas d'usage principal : repérer les articles classés A (ou moins) qui mériteraient déjà un label, et voir d'un coup d'œil s'il reste « peu de boulot » avant de proposer. Usage personnel, en préparation, jamais pour les relecteurs.

Différence avec le modèle global existant (taille de l'article, nombre de modèles) : ici, évaluation détaillée critère par critère, avec localisation des défauts.

## Périmètre MVP

- Pages concernées : articles publiés uniquement (espace principal). Pas de brouillons, sous-pages utilisateur ni éditeur.
- Référentiels, dans cet ordre de développement : Bon article fr, Good Article en, Article de qualité fr, Featured Article en. Les critères viennent des pages officielles de chaque wiki.
- Langue de l'interface : celle de l'interface MediaWiki de l'utilisateur, pas celle du wiki.
- Pas de mémoire par article : chaque ouverture repart de zéro. Les cases cochées à la main ne survivent pas au rechargement.
- Pas de règles locales au départ : on les ajoutera après une ou deux utilisations réelles.

## Forme

- Userscript JS (Tampermonkey ou `common.js`), sans serveur ni dépendance cloud propre.
- Un bouton dans le menu de la page ouvre un panneau latéral.
- Données par API officielles uniquement : API MediaWiki (wikitexte, HTML analysé, catégories) et LiftWing. Aucun scraping.
- Sur Vue avec Wikimedia Codex. Use https://github.com/fuzheado/Wikipedia-AI-Skills for reference 

## Panneau

1. **Choix du label visé** (BA, AdQ), selon le wiki.
2. **Liste des critères.** Pour chacun :
   - critère objectif : oui/non ;
   - critère subjectif : feu tricolore (vert/orange/rouge) ;
   - une phrase de justification ;
   - un compteur de problèmes (ex. « 7 passages »).
3. **Pourcentage global indicatif** calculé à partir des critères.
4. **Clic sur un critère** : liste des passages fautifs, chacun cliquable. Un clic saute à la phrase dans l'article et la surligne. Un saut rapide vers le premier passage.

## Contrôles automatiques (règles)

Chaque critère officiel est rattaché à une ou plusieurs règles. Liste de départ, à compléter en lisant les critères de chaque wiki :

- **Sources** : phrases ou paragraphes sans note, modèles « référence nécessaire » / « citation needed », sources mortes, sources non fiables connues (liste à définir), notes mal formées, sections vides de sources.
- **Structure** : longueur et présence de l'introduction, plan cohérent, sections trop courtes, sections vides, présence de « Voir aussi », « Notes et références », « Bibliographie ».
- **Illustrations** : images sans texte alternatif ni légende, licence invalide, absence d'illustration.
- **Neutralité (indices)** : adjectifs valorisants ou péjoratifs, tournures « on », « nous », formulations vagues (« certains disent », « il est reconnu que »), absence de sources contradictoires.
- **Prose (indices)** : phrases très longues, paragraphes d'une seule phrase, répétitions, anglicismes, majuscules ou gras abusifs.
- **Stabilité** : bandeaux de maintenance, guerre d'édition récente, discussion ouverte (via l'historique). -> PAS BESOIN : si ça y est, on sait au premier coup d'œil que ce n'est pas labellisable.
- **Couverture** : absence de sections attendues pour le type d'article. À traiter plus tard, difficile à automatiser.
- **Liens** : liens rouges, pages d'homonymie, liens internes manquants dans l'introduction.

Les indices subjectifs restent des alertes, pas des verdicts : l'utilisateur tranche avec la case à cocher.

IA générative hébergée sur Liftwing via Toolforge

## Hors périmètre

- Aucune modification automatique de l'article.
- Pas de dépôt de proposition, pas d'usage côté relecteur.
- Pas de sauvegarde des résultats.

## Questions encore ouvertes

2. **Liste de sources non fiables** : démarrer sans
3. **Format du pourcentage global** -> en fait ça devrait être un feu tricolore
4. **Mode d'installation** : `common.js` du compte (synchro entre machines)

6. **Étape suivante** : un premier prototype limité à Bon article fr, en fin de panneau les règles « sources » et « structure » seulement ? -> ok
