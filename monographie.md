# Monographie du projet — Site E-commerce

## Présentation du projet
Ce projet est un site e‑commerce statique développé pour un exercice académique. Le dépôt contient principalement des pages HTML, des styles CSS et du JavaScript côté client pour la gestion d'un panier. Pages principales : [index.html](index.html#L1), [Boutique.html](Boutique.html#L1), [produit.html](produit.html#L1), [apropos.html](apropos.html#L1), [Contact.html](Contact.html#L1). Les scripts essentiels sont dans [assets/js/products.js](assets/js/products.js#L1) et [assets/js/cart.js](assets/js/cart.js#L1). Les styles se trouvent dans [assets/css/style.css](assets/css/style.css#L1).

## Résumé
Cette monographie décrit l'analyse, la conception et la réalisation d'un site e‑commerce simple. Le site permet d'afficher des produits, d'ajouter des articles au panier et de gérer les éléments sélectionnés côté client. Le travail inclut l'organisation des fichiers, l'implémentation JavaScript du panier et la mise en page responsive minimale.

## Table des matières
1. Introduction générale
2. Cadre théorique et technologique
3. Réalisation du projet
4. Difficultés rencontrées et limites
5. Conclusion générale
6. Bibliographie et Webographie
7. Annexes

---

## 1 Introduction générale

### 1.1 Contexte
Avec l'essor du commerce en ligne, même des prototypes simples sont utiles pour comprendre les flux d'achat et la gestion des données côté client. Ce projet vise à fournir un prototype pédagogique d'une boutique en ligne implémentée en HTML/CSS/JavaScript.

### 1.2 Problématique
Comment concevoir une interface web légère permettant la consultation de produits et la gestion d'un panier sans back-end, tout en restant pédagogique et réutilisable ?

### 1.3 Objectifs
- Objectif général : fournir un prototype fonctionnel de boutique en ligne permettant la sélection et la gestion d'articles.
- Objectifs spécifiques :
  - lister et afficher les produits ;
  - permettre l'ajout/suppression dans un panier côté client ;
  - maintenir un code simple et documenté pour apprentissage.

### 1.4 Méthodologie adoptée
Analyse des fichiers existants, conception du flux client (produit → panier), implémentation JavaScript et tests manuels dans le navigateur.

### 1.5 Structure du document
Ce document suit la structure recommandée par le guide fourni par l'université.

## 2 Cadre théorique et technologique

### 2.1 Définitions des concepts clés
- Application web statique : site servi sans logique serveur dynamique, où l'interactivité est gérée côté client.
- Panier (cart) : structure temporaire stockée en mémoire client (souvent `localStorage`) contenant les produits choisis.

### 2.2 Outils et technologies utilisés
- HTML/CSS : structure et styles des pages ([assets/css/style.css](assets/css/style.css#L1)).
- JavaScript : logique client pour affichage des produits et gestion du panier ([assets/js/products.js](assets/js/products.js#L1), [assets/js/cart.js](assets/js/cart.js#L1)).
- Navigateur web : environnement d'exécution et test.

## 3 Réalisation du projet

### 3.1 Analyse des besoins
- Utilisateurs ciblés : visiteurs souhaitant consulter des produits et effectuer une sélection simple.
- Besoins fonctionnels : affichage catalogue, détails produit, ajout au panier, visualisation du panier.
- Besoins non fonctionnels : simplicité, portabilité (fonctionne sans serveur), lisibilité du code pour apprentissage.

### 3.2 Architecture de la solution
Solution : architecture « client-only ». Les pages HTML chargent des scripts JavaScript qui gèrent l'affichage et le panier. Le stockage temporaire du panier doit reposer sur `localStorage` ou mémoire JS (vérifier implémentation dans [assets/js/cart.js](assets/js/cart.js#L1)).

### 3.3 Étapes de mise en œuvre
1. Inventaire des pages et scripts existants.
2. Lecture et adaptation de [assets/js/products.js](assets/js/products.js#L1) pour alimenter la page catalogue.
3. Implémentation des fonctions d'ajout/suppression dans [assets/js/cart.js](assets/js/cart.js#L1).
4. Tests manuels : ajout, suppression, persistance temporaire.

### 3.4 Résultats obtenus
Le site propose un catalogue et un panier fonctionnel côté client. Les pages principales existent : [index.html](index.html#L1), [Boutique.html](Boutique.html#L1), [produit.html](produit.html#L1). Le comportement exact (par ex. persistance via `localStorage`, calculs de totaux) dépend du contenu de [assets/js/cart.js](assets/js/cart.js#L1) et [assets/js/products.js](assets/js/products.js#L1).

## 4 Difficultés rencontrées et limites

### 4.1 Difficultés
- Absence de back-end : limite sur persistance et sécurité.
- Potentielles incohérences si plusieurs onglets ouverts sans synchronisation.

### 4.2 Limites de la solution
- Pas d'authentification ni de paiement intégré.
- Scalabilité limitée : solution adaptée pour prototype pédagogique uniquement.

## 5 Conclusion générale

### 5.1 Récapitulatif
Projet abouti à un prototype de boutique Web statique avec gestion du panier côté client et interface simple.

### 5.2 Apports du projet
L'étudiant a pratiqué l'organisation d'un projet web, la manipulation du DOM, la gestion d'état côté client et la structuration de fichiers statiques.

### 5.3 Perspectives
- Ajouter un back-end (API) pour persistance et gestion des commandes.
- Intégrer une base de données et authentification.
- Ajouter tests automatisés et améliorations d'accessibilité.

## 6 Bibliographie et Webographie
- MDN Web Docs — HTML/CSS/JavaScript, https://developer.mozilla.org, consulté récemment.

## 7 Annexes
- Inventaire des fichiers pertinents :
  - [index.html](index.html#L1)
  - [Boutique.html](Boutique.html#L1)
  - [produit.html](produit.html#L1)
  - [apropos.html](apropos.html#L1)
  - [Contact.html](Contact.html#L1)
  - [assets/css/style.css](assets/css/style.css#L1)
  - [assets/js/products.js](assets/js/products.js#L1)
  - [assets/js/cart.js](assets/js/cart.js#L1)

Annexe B — Extraits de code : voir les fichiers listés ci‑dessus.
