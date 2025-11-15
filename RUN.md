# Subir docker
docker compose up -d

# Pausar docker
docker compose stop

# Subir migrates (prisma)
npx prisma migrate deploy
npx prisma generate

# Prisma Studio
npx prisma studio

# Subit API
pnpm dev


pnpm test
pnpm test:e2e
pnpm test:coverage
