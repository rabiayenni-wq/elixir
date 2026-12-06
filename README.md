# ELIXIR MARKET — prototype

Prototype front-end d'une marketplace généraliste.

## Prérequis
- Node.js 20 ou plus récent
- npm

## Installation
```bash
npm install
npm run dev
```
Ouvre ensuite http://localhost:3000.

## Ce qui fonctionne
- Recherche et filtrage des produits de démonstration
- Ajout/retrait d'articles dans un panier local
- Affichage responsive ordinateur/mobile
- Sélecteur de langue visuel (les traductions ne sont pas encore branchées)

## Ce qui n'est PAS encore connecté
- Comptes clients et vendeurs
- Base de données / catalogue persistant
- Paiement et reversements multi-vendeurs
- Livraison, suivi, retours et remboursements
- Modération, vérification des vendeurs et administration
- Traductions réelles

Les produits, vendeurs et prix sont des exemples fictifs. Aucun achat réel n'est possible.

## Prochaines briques de production
1. Authentification et base de données (par ex. PostgreSQL + Prisma).
2. Modèles vendeur, boutique, produit, stock, commande et commission.
3. Paiements marketplace avec un prestataire compatible et vérification KYC.
4. Gestion des commandes fractionnées entre vendeurs, remboursements et litiges.
5. Traductions réelles et devises.
6. Sécurité, conformité, tests, sauvegardes et déploiement.

Ne pas publier ce prototype comme une marketplace opérationnelle sans ces intégrations et contrôles.
