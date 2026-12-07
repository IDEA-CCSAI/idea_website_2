import { randomUUID } from 'node:crypto'
import { getPayload } from 'payload'
import config from '../../src/payload.config.js'

export const testUser = {
  email: `idea-test-${randomUUID()}@example.test`,
  password: randomUUID(),
}

export async function seedTestUser(): Promise<string> {
  const payload = await getPayload({ config })
  const user = await payload.create({ collection: 'users', data: testUser })
  return user.id
}

export async function cleanupTestUser(id: string): Promise<void> {
  const payload = await getPayload({ config })
  await payload.delete({ collection: 'users', id })
}
