import { authBootstrap } from '#/server/better-auth/auth-bootstrap.ts'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/seed')({
  server: {
    handlers: {
      POST: async () => {
        const response = await authBootstrap()

        if (!response) {
          return new Response(JSON.stringify({ message: 'already created' }), {
            headers: { 'content-type': 'application/json' },
          })
        }

        return new Response(JSON.stringify(response), {
          headers: { 'content-type': 'application/json' },
        })
      },
    },
  },
})
