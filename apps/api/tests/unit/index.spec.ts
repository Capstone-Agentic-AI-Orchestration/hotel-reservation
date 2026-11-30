import request from 'supertest';

import { app, SERVICE_NAME } from '../../src/app';

describe('hotel-reservation-api', () => {
  it('exports SERVICE_NAME', () => {
    expect(SERVICE_NAME).toBe('hotel-reservation-api');
  });

  it('answers GET /health', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('returns rooms with the documented shape and both availability statuses', async () => {
    const res = await request(app).get('/api/rooms');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      rooms: [
        { id: expect.any(String), name: expect.any(String), status: 'available' },
        { id: expect.any(String), name: expect.any(String), status: 'unavailable' },
      ],
    });
    expect(res.body.rooms).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ status: 'available' }),
        expect.objectContaining({ status: 'unavailable' }),
      ]),
    );
  });
});
