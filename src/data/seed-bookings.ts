import type { Booking } from "../domain/booking";

export const DEMO_DATE = "2026-08-18";

export const SEED_BOOKINGS: Booking[] = [
  {
    id: "seed-morning-sync",
    roomId: "yangtze",
    title: "团队晨会",
    startTime: "10:00",
    endTime: "11:00",
  },
  {
    id: "seed-requirement-review",
    roomId: "yangtze",
    title: "需求评审",
    startTime: "13:00",
    endTime: "14:00",
  },
  {
    id: "seed-design-session",
    roomId: "yellow-river",
    title: "设计讨论",
    startTime: "10:00",
    endTime: "11:00",
  },
];

export function freshSeedBookings(): Booking[] {
  return SEED_BOOKINGS.map((booking) => ({ ...booking }));
}
