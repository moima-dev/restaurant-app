# Application de gestion de restauration du personnel

Prototype d'application interne pour gérer la restauration du personnel (employés, restaurant, RH) développé dans le cadre d'un test de stage développeur full‑stack.
## Stack technique

- Frontend : React (Vite, React Router)
- Backend : Node.js + Express
- Base de données : MongoDB
## Structure du projet

restaurant-app/
backend/ # API Node.js / Express
frontend/ # Interface React
undefined
## Installation

### Prérequis

- Node.js
- MongoDB en local (`mongodb://127.0.0.1:27017`)

### Backend
cd backend
npm install

### Frontend
cd frontend
npm install
## Lancement

### Lancer le backend
cd backend
npm run dev

Le serveur écoute sur `http://localhost:5000`.

### Lancer le frontend
cd frontend
npm run dev

L'interface est accessible sur l'URL indiquée par Vite (par défaut `http://localhost:5173`).

## Parcours fonctionnels

### Employé

- Choisir le rôle "Employee" sur la page d'accueil.
- Voir la liste des plats disponibles.
- Passer une commande.
- Voir "My orders" (liste des commandes pour un employé de démo).

### Restaurant

- Choisir le rôle "Restaurant".
- Ajouter de nouveaux plats.
- Voir la liste des plats créés.

### Ressources Humaines (HR)

- Choisir le rôle "HR".
- Créer des recharges pour un employé (en saisissant son `Employee ID`).
- Voir l'historique des recharges ("Topup history").
- Afficher ou cacher "Topup history" et "My orders" via les boutons.
## Données de démo

Pour le prototype, un employé de test est créé dans MongoDB et son `_id` est utilisé dans :

- `frontend/src/pages/EmployeeDashboard.jsx`
- `frontend/src/pages/HrDashboard.jsx`

Mettre le même `_id` dans les constantes `EMPLOYEE_ID` de ces deux fichiers.
