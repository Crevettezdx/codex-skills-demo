export const ROOMS = [
  { id: "yangtze", name: "长江会议室", accent: "cobalt" },
  { id: "yellow-river", name: "黄河会议室", accent: "amber" },
] as const;

export type RoomId = (typeof ROOMS)[number]["id"];

export interface Booking {
  id: string;
  roomId: RoomId;
  title: string;
  startTime: string;
  endTime: string;
}

export interface BookingDraft {
  roomId: RoomId;
  title: string;
  startTime: string;
  endTime: string;
}

export const TIME_OPTIONS = Array.from({ length: 19 }, (_, index) => {
  const totalMinutes = 9 * 60 + index * 30;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
});

export function roomName(roomId: RoomId): string {
  return ROOMS.find((room) => room.id === roomId)?.name ?? roomId;
}
