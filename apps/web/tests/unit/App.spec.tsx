import { renderToString } from 'react-dom/server';

import { RoomAvailability } from '../../src/App';
import { getRooms } from '../../src/rooms';

describe('RoomAvailability', () => {
  it('labels available and unavailable rooms clearly', () => {
    const html = renderToString(
      <RoomAvailability
        state={{
          status: 'loaded',
          rooms: [
            { id: '101', name: 'Garden Suite', status: 'available' },
            { id: '102', name: 'City Room', status: 'unavailable' }
          ]
        }}
      />
    );

    expect(html).toContain('Garden Suite');
    expect(html).toContain('Available');
    expect(html).toContain('City Room');
    expect(html).toContain('Unavailable');
  });

  it('shows a loading state', () => {
    expect(renderToString(<RoomAvailability state={{ status: 'loading' }} />)).toContain(
      'Loading room availability'
    );
  });

  it('shows an empty state', () => {
    expect(
      renderToString(<RoomAvailability state={{ status: 'loaded', rooms: [] }} />)
    ).toContain('No rooms are currently listed');
  });

  it('shows an error state', () => {
    expect(renderToString(<RoomAvailability state={{ status: 'error' }} />)).toContain(
      'could not be loaded'
    );
  });
});

describe('getRooms', () => {
  it('requests the room collection from the specified endpoint', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        rooms: [{ id: '101', name: 'Garden Suite', status: 'available' }]
      })
    });
    global.fetch = fetchMock;

    await expect(getRooms()).resolves.toEqual([
      { id: '101', name: 'Garden Suite', status: 'available' }
    ]);
    expect(fetchMock).toHaveBeenCalledWith('/api/rooms');
  });
});
