# Memory Agro — Jeu de Mémoire des Fruits Tropicaux

Un jeu de mémoire moderne développé avec **React** et **Vite**. Ce projet applique des concepts avancés de gestion d'état et d'effets de bord pour créer une expérience ludique et éducative autour des variétés de l'agrobusiness tropical.

---

## 🎯 Objectif du Projet

L'objectif principal est de tester et consolider la mémoire visuelle. Le joueur doit cliquer sur chaque carte de fruit une seule fois. À chaque clic, l'intégralité du tableau est mélangée. Si le joueur clique deux fois sur le même fruit, son score est réinitialisé.

### Fonctionnalités Clés
* **Consommation d'une API externe :** Récupération dynamique d'images haute définition de fruits tropicaux (papaye, mangue, avocat, etc.) via l'API Pexels.
* **Système de Score Dynamique :** Suivi en temps réel du score actuel et persistance du meilleur score (record).
* **Mélange Aléatoire :** Réorganisation instantanée des cartes à chaque interaction utilisateur.
* **Architecture Propre :** Découpage du code en composants React réutilisables respectant le principe de responsabilité unique.

---

## 🛠️ Technologies Utilisées

* **Framework :** React (Hooks : `useState`, `useEffect`)
* **Outil de Build :** Vite (rapide et moderne)
* **API Externe :** Pexels API (Gestion de requêtes asynchrones et sécurisation par variables d'environnement)
* **Design :** CSS3 personnalisé (Grille responsive avec `Grid Layout`)
