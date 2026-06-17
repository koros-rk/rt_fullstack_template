import { SeedAdmin } from './seed-admin.ts'

export async function main() {
  console.log('Seeding started')

  await SeedAdmin()

  console.log('Seeding finished')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => {
    process.exit(0)
  })
