# Meetboard booking

Meetboard presents and manages room bookings for one fixed demonstration date.

## Language

**Booking**:
A scheduled use of one meeting room with a title of 1–30 trimmed, user-visible characters and a valid time range on the demonstration date.
_Avoid_: Event, schedule item

**Time range**:
The start and end time of a booking; its end must be later than its start and its duration cannot exceed two hours.
_Avoid_: Time slot

**Booking conflict**:
An overlap between the time ranges of two bookings for the same meeting room; bookings whose ranges only touch do not conflict.
_Avoid_: Collision, double booking
