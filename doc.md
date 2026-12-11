# Prisma

1. `contract.prisma` = le schéma : décrit les tables et leurs colonnes.
2. Migration (`prisma migrate dev`) = crée vraiment les tables dans Postgres.
3. `PrismaService` = le client partagé qu'on injecte dans le code
   pour lire et écrire dans ces tables.

Les fichiers générés (contract.json, contract.d.ts ?) ne se modifient pas à la main.
