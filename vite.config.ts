import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    dir: 'src',
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          dir: 'src/use-cases',
        }
      },
      {
        extends: true,
        test: {
          name: 'e2e',
          dir: 'src/http/controllers',
          globals: true,
          globalSetup: ['./prisma/vitest-environment-prisma/prisma-test-environment.ts'],
          poolOptions: {
            threads: {
              singleThread: true,
            }
          }
        }
      }
    ]
  },
})
