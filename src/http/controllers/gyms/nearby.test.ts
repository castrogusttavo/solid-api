import { app } from '@/app';
import { createAndAuthenticateUser } from '@/utils/test/create-and-authenticate-user';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

describe('Nearby Gym (e2e)', () => {
  beforeAll(async() => {
    await app.ready()
  })

  afterAll(async() => {
    await app.close()
  })

  it('should be able to list nearby gyms', async() => {
    const { token } = await createAndAuthenticateUser(app, true)

    await request(app.server).post('/gyms').set('Authorization', `Bearer ${token}`).send({
      title: 'Nearby Gym',
      description: 'Some description',
      phone: '11999999999',
      latitude: -23.9638172,
      longitude: -46.3789274,
    })

    await request(app.server).post('/gyms').set('Authorization', `Bearer ${token}`).send({
      title: 'Far Gym',
      description: 'Some description',
      phone: '11999999999',
      latitude: -23.9808622,
      longitude: -46.2422402,
    })

    const response = await request(app.server).get('/gyms/nearby').query({
      latitude: -23.9638172,
      longitude: -46.3789274,
    }).set('Authorization', `Bearer ${token}`).send()

    expect(response.statusCode).toEqual(200)
    expect(response.body.gyms).toHaveLength(1)
    expect(response.body.gyms[0].title).toEqual('Nearby Gym')
  })
})
