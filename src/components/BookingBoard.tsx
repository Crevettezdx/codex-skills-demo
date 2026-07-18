import { ROOMS, type Booking } from "../domain/booking";

interface BookingBoardProps {
  bookings: Booking[];
  onCancel: (bookingId: string) => void;
}

export function BookingBoard({ bookings, onCancel }: BookingBoardProps) {
  return (
    <section className="board" aria-label="会议室日程">
      <div className="board-header">
        <div>
          <span className="eyebrow">DAILY SCHEDULE</span>
          <h2>今日安排</h2>
        </div>
        <div className="legend" aria-label="图例">
          <span><i className="legend-dot cobalt" />长江</span>
          <span><i className="legend-dot amber" />黄河</span>
        </div>
      </div>

      <div className="room-list">
        {ROOMS.map((room) => {
          const roomBookings = bookings
            .filter((booking) => booking.roomId === room.id)
            .sort((left, right) => left.startTime.localeCompare(right.startTime));

          return (
            <article className="room-card" key={room.id}>
              <header>
                <div className={`room-marker ${room.accent}`} aria-hidden="true" />
                <div>
                  <h3>{room.name}</h3>
                  <p>{roomBookings.length} 个预约</p>
                </div>
              </header>

              <div className="booking-list">
                {roomBookings.length === 0 ? (
                  <p className="empty-state">今天还没有安排</p>
                ) : (
                  roomBookings.map((booking) => (
                    <div className="booking-row" key={booking.id}>
                      <time>
                        <strong>{booking.startTime}</strong>
                        <span>{booking.endTime}</span>
                      </time>
                      <div className={`booking-accent ${room.accent}`} />
                      <div className="booking-title">
                        <strong>{booking.title}</strong>
                        <span>{booking.startTime} — {booking.endTime}</span>
                      </div>
                      <button
                        className="ghost-button"
                        type="button"
                        onClick={() => onCancel(booking.id)}
                        aria-label={`取消预约：${booking.title}`}
                      >
                        取消
                      </button>
                    </div>
                  ))
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
