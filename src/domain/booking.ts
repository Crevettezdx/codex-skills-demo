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

export type BookingValidationResult =
  | { kind: "valid"; title: string }
  | { kind: "title-required" }
  | { kind: "title-too-long" }
  | { kind: "invalid-time-range" }
  | { kind: "duration-too-long" }
  | { kind: "booking-conflict" };

export const TIME_OPTIONS = Array.from({ length: 19 }, (_, index) => {
  const totalMinutes = 9 * 60 + index * 30;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
});

export function minutesSinceMidnight(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function visibleCharacterCount(value: string): number {
  return Array.from(new Intl.Segmenter("zh-CN", { granularity: "grapheme" }).segment(value)).length;
}

export function hasBookingConflict(bookings: Booking[], draft: BookingDraft): boolean {
  return bookings.some(
    (booking) =>
      booking.roomId === draft.roomId &&
      draft.startTime < booking.endTime &&
      draft.endTime > booking.startTime,
  );
}

export function validateBooking(
  bookings: Booking[],
  draft: BookingDraft,
): BookingValidationResult {
  const title = draft.title.trim();

  if (title.length === 0) {
    return { kind: "title-required" };
  }

  if (visibleCharacterCount(title) > 30) {
    return { kind: "title-too-long" };
  }

  if (draft.endTime <= draft.startTime) {
    return { kind: "invalid-time-range" };
  }

  if (minutesSinceMidnight(draft.endTime) - minutesSinceMidnight(draft.startTime) > 120) {
    return { kind: "duration-too-long" };
  }

  if (hasBookingConflict(bookings, draft)) {
    return { kind: "booking-conflict" };
  }

  return { kind: "valid", title };
}

export function roomName(roomId: RoomId): string {
  return ROOMS.find((room) => room.id === roomId)?.name ?? roomId;
}
