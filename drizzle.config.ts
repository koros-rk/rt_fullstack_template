import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'

config({ path: ['.env.local', '.env'] })

export default defineConfig({
  out: './drizzle',
  schema: [
    './src/server/models/authorization/',
    './src/server/models/colaboration/',
    './src/server/models/configuration/',
    './src/server/models/organization/',
    './src/server/models/storage/',
  ],
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
})
