import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'

config({ path: ['.env.local', '.env'] })

export default defineConfig({
  out: './drizzle',
  schema: [
    './src/app/server/models/authorization/',
    './src/app/server/models/colaboration/',
    './src/app/server/models/configuration/',
    './src/app/server/models/organization/',
    './src/app/server/models/storage/',
  ],
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
})
