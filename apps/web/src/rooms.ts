export type RoomStatus = 'available' | 'unavailable';

export interface Room {
  id: string;
  name: string;
  status: RoomStatus;
}

interface RoomsResponse {
  rooms: Room[];
}

export async function getRooms(): Promise<Room[]> {
  const response = await fetch('/api/rooms');
  if (!response.ok) {
    throw new Error(`Unable to load rooms (HTTP ${response.status})`);
  }

  const data = (await response.json()) as RoomsResponse;
  return data.rooms;
}
