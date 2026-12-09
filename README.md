# Music Room

Application mobile collaborative autour de la musique.

## Organisation du travail en équipe

Le développement est réparti **par service fonctionnel**. Chaque service dispose d'une branche Git dédiée, sur laquelle les membres concernés travaillent sans modifier directement la version de production.

L'objectif est de permettre le développement en parallèle, tout en conservant une version **`prod` stable et intégrable**.

## Répartition des services

| Branche | Service |
| --- | --- |
| `service/auth` | Authentification |
| `service/profile` | Profil utilisateur |
| `service/votes` | Music Track Vote |
| `service/playlists` | Music Playlist Editor |
| `service/delegation` | Music Control Delegation |
| `service/mobile` | Application mobile |
| `service/infrastructure` | Infrastructure technique |

## Les services de music-room

### Authentification

- [ ] Creation d'un profil utilisateur
    - [ ] Mail/Mdp
    - [ ] Compte Facebook ou Google

### Profil utilisateur

- [ ] Lier son profil a son compte Facebook ou Google
- [ ] Mettre a jour ses informations public
    - [ ] Nom utilisateur
- [ ] Mettre a jour ses informations (visible par les amis)
    - [ ] Liste d'amis
- [ ] Mettre a jour ses informations privee
    - [ ] Mot de passe
    - [ ] Adresse email
- [ ] Mettre a jour les preferences musicales
    - [ ] Titre favoris

### Music Track Vote

- [ ] Création d'un groupe
- [ ] Mode public
    - [ ] Visible et rejoignable par tout le monde
- [ ] Mode privée
    - [ ] Visible et rejoignable par les utilisateurs invités
- [ ] Systeme de permission
    - [ ] Par default, tout le monde peut voter et/ou suggerer une musique
    - [ ] Seulement les utilisateur invités
    - [ ] Present sur une plage horraire precise
- [ ] Trier la liste des suggestion par vote

### Music Playlist Editor

- [ ] Création d'une playlist
- [ ] Mode public
    - [ ] Visible par tout le monde
- [ ] Mode privée
    - [ ] Visible par les utilisateurs invités
- [ ] Systeme de permission
    - [ ] Par default, tout le monde peut modifier la playlist
    - [ ] Seulement les utilisateur invités

### Music Control Delegation.

- [ ] ...

## Commandes Git essentielles


### Créer une branche de service

```bash
git switch prod
git pull origin prod
git switch -c service/auth
git push -u origin service/auth
```

Remplacer `auth` par `profile`, `playlists`, `votes`, etc.

### Travailler sur sa branche

```bash
git switch service/auth
git add .
git commit -m "feat(auth): add user registration"
git push origin service/auth
```

## Dépendances entre services

Ordre de démarrage conseillé :

1. **Infrastructure** : serveur, base de données, conventions et CI.
2. **Authentification** : identité et gestion des sessions.
3. **Profil** : données utilisateur et visibilité.
4. **Playlists et votes** : développement en parallèle dès que les contrats communs sont fixés.
5. **Mobile** : démarrage tôt avec écrans et API simulées, puis intégration progressive des API réelles.

Le développement en parallèle est possible même si certains services ne sont pas encore terminés : utiliser des contrats API et des données de test convenus à l'avance.