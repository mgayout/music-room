# Music Room : base technique et organisation du projet

## 1. Objectif

Développer une application mobile collaborative autour de la musique, connectée à un serveur central. Les utilisateurs doivent pouvoir créer un compte, gérer leur profil et interagir avec des playlists ou des événements musicaux.

### Fonctionnalités retenues

Le sujet demande de choisir au moins deux services. Pour commencer, nous retenons :

1. **Music Track Vote** : proposer des morceaux et voter pour leur ordre de lecture.
2. **Music Playlist Editor** : créer et modifier des playlists à plusieurs utilisateurs.

Les deux fonctionnalités partagent les comptes utilisateurs, les morceaux, les permissions et la synchronisation.

### Fonctionnalités communes

- Inscription et connexion par email/mot de passe et compte Google ou Facebook.
- Validation de l'email et récupération du mot de passe.
- Gestion du profil et de sa confidentialité.
- Création et consultation de playlists.
- Gestion des invitations et des droits d'accès.
- Proposition de morceaux et votes.
- Mise à jour des playlists et des votes en temps réel.

## 2. Technologies choisies

| Partie | Technologie | Rôle |
|---|---|---|
| Application mobile | **React Native + Expo** | Interface Android/iOS |
| Langage | **TypeScript** | Langage commun au mobile et au serveur |
| Backend | **Node.js + NestJS ** ou FastAPI ou Flask | API et logique métier |
| Communication | **REST + WebSocket** | Requêtes et mises à jour temps réel |
| Base de données | **PostgreSQL** | Stockage des utilisateurs, playlists et votes |
| Accès aux données | **Prisma** | Modèles et requêtes à la base |
| Authentification | **JWT + OAuth 2.0 / OpenID Connect** | Sessions et connexion sociale |
| Développement collaboratif | **Git + GitLab ou GitHub** | Partage et suivi du code |

**Principe :** commencer avec un seul backend NestJS organisé en modules. Il n'est pas nécessaire de créer des microservices.

## 3. Architecture générale

```text
Application mobile (React Native)
           |
      REST / WebSocket
           |
           v
     Backend NestJS
     | Authentification
     | Utilisateurs
     | Playlists
     | Morceaux
     | Votes / événements
           |
         Prisma
           |
           v
       PostgreSQL
```

- **Mobile** : affiche les données et transmet les actions des utilisateurs.
- **Backend** : vérifie les droits, applique les règles métier et diffuse les mises à jour.
- **Base de données** : conserve l'état officiel des comptes, playlists et votes.

### Modules backend

| Module | Responsabilité |
|---|---|
| `auth` | Inscription, connexion, sessions |
| `users` | Profils et confidentialité |
| `tracks` | Catalogue et informations des morceaux |
| `playlists` | Création, modification, partage |
| `votes` | Votes et classement des morceaux |
| `events` | Événements musicaux et participants |

Dans chaque module, les **controllers** reçoivent les requêtes, les **services** gèrent les règles métier et **Prisma** accède à PostgreSQL.

## 4. Organisation du dépôt

Un seul dépôt pour le mobile, le serveur et la documentation :

```text
music-room/
├── mobile/
│   ├── src/
│   │   ├── app/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── playlists/
│   │   │   └── votes/
│   │   ├── components/
│   │   └── services/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── tracks/
│   │   ├── playlists/
│   │   ├── votes/
│   │   └── events/
│   ├── prisma/
│   └── package.json
├── docs/
├── .env.example
├── .gitignore
└── README.md
```

Ne jamais enregistrer de mots de passe, clés privées ou secrets dans le dépôt.

## 5. Modèle de données initial

Entités principales :

- **User** : compte, identité, préférences et confidentialité.
- **Track** : titre, artiste, durée et identifiant musical.
- **Playlist** : nom, propriétaire et visibilité.
- **PlaylistTrack** : association d'un morceau à une playlist et position.
- **PlaylistMember** : utilisateurs invités et droits d'édition.
- **Event** : session de vote, organisateur et visibilité.
- **EventTrack** : morceau proposé dans un événement.
- **Vote** : utilisateur, morceau proposé et choix de vote.

Les relations et les règles exactes seront définies avant l'implémentation des endpoints.

## 6. Méthodologie de groupe

### Organisation des tâches

Utiliser un tableau simple : **À faire → En cours → En revue → Terminé**.

Chaque tâche doit avoir un objectif clair et une personne responsable.

### Utilisation de Git

1. Créer une branche par fonctionnalité, par exemple `feature/auth`.
2. Développer la fonctionnalité.
3. Ouvrir une Merge Request / Pull Request.
4. Faire relire les modifications.
5. Fusionner dans `main`.

### Répartition indicative pour quatre personnes

| Membre | Partie principale |
|---|---|
| 1 | Comptes et authentification |
| 2 | Backend playlists et votes |
| 3 | Écrans et navigation mobile |
| 4 | Synchronisation temps réel et intégration |

Cette répartition est indicative : les interfaces entre modules doivent être définies ensemble.

## 7. Étapes de réalisation

### Étape 1 : préparer le projet

- [ ] Confirmer les deux services retenus.
- [ ] Définir les écrans principaux.
- [ ] Dessiner le modèle de données.
- [ ] Créer le dépôt et les dossiers `mobile` et `backend`.
- [ ] Initialiser React Native, NestJS, PostgreSQL et Prisma.

### Étape 2 : comptes utilisateurs

- [ ] Créer les écrans d'inscription et de connexion.
- [ ] Développer l'authentification côté serveur.
- [ ] Ajouter les profils et la confidentialité.
- [ ] Connecter les écrans à l'API.

### Étape 3 : playlists

- [ ] Créer et consulter une playlist.
- [ ] Ajouter, supprimer et déplacer des morceaux.
- [ ] Gérer les membres et les droits de modification.

### Étape 4 : événements et votes

- [ ] Créer un événement musical.
- [ ] Proposer des morceaux.
- [ ] Voter et afficher le classement.
- [ ] Appliquer les permissions de participation et de vote.

### Étape 5 : synchronisation

- [ ] Connecter les clients au serveur via WebSocket.
- [ ] Diffuser les changements de playlists.
- [ ] Diffuser les résultats des votes.
- [ ] Gérer les modifications simultanées côté serveur.

## 8. Premier objectif concret

Construire un parcours complet, même minimal :

1. L'utilisateur ouvre l'application.
2. Il se connecte.
3. Il crée une playlist.
4. La playlist est enregistrée dans PostgreSQL via le backend.
5. Il retrouve sa playlist en revenant sur l'écran de liste.

**Une fois ce parcours opérationnel**, ajouter les invitations, les votes et les mises à jour temps réel.

---

> **Périmètre de ce document :** uniquement la base fonctionnelle, les technologies, l'architecture et l'organisation initiale. Les sections dédiées aux tests, à la CI/CD, aux performances et aux améliorations futures ont été retirées à la demande. Cela ne signifie pas que toutes ces exigences sont facultatives dans le sujet d'origine.