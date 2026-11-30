import { useEffect, useState } from 'react';
import { getRooms, type Room } from './rooms';

type AvailabilityState =
  | { status: 'loading' }
  | { status: 'loaded'; rooms: Room[] }
  | { status: 'error' };

export function RoomAvailability({ state }: { state: AvailabilityState }) {
  if (state.status === 'loading') {
    return <p role="status">Loading room availability…</p>;
  }

  if (state.status === 'error') {
    return <p role="alert">Room availability could not be loaded. Please try again later.</p>;
  }

  if (state.rooms.length === 0) {
    return <p>No rooms are currently listed.</p>;
  }

  return (
    <ul aria-label="Room availability">
      {state.rooms.map((room) => (
        <li key={room.id}>
          <span>{room.name}</span>
          {' — '}
          <span>{room.status === 'available' ? 'Available' : 'Unavailable'}</span>
        </li>
      ))}
    </ul>
  );
}

export function App() {
  const [state, setState] = useState<AvailabilityState>({ status: 'loading' });

  useEffect(() => {
    let active = true;

    getRooms().then(
      (rooms) => {
        if (active) setState({ status: 'loaded', rooms });
      },
      () => {
        if (active) setState({ status: 'error' });
      }
    );

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>Room availability</h1>
      <RoomAvailability state={state} />
    </main>
  );
}
