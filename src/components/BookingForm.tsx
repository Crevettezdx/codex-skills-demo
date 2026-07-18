import { useState, type FormEvent } from "react";
import {
  ROOMS,
  TIME_OPTIONS,
  type BookingDraft,
  type RoomId,
} from "../domain/booking";

interface BookingFormProps {
  onSubmit: (draft: BookingDraft) => void;
}

export function BookingForm({ onSubmit }: BookingFormProps) {
  const [roomId, setRoomId] = useState<RoomId>(ROOMS[0].id);
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("11:00");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ roomId, title, startTime, endTime });
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="section-heading">
        <span className="eyebrow">NEW BOOKING</span>
        <h2>创建预约</h2>
        <p>选择会议室和时间段，安排下一次协作。</p>
      </div>

      <label>
        <span>会议室</span>
        <select
          aria-label="会议室"
          value={roomId}
          onChange={(event) => setRoomId(event.target.value as RoomId)}
        >
          {ROOMS.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>预约标题</span>
        <input
          aria-label="预约标题"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="例如：项目同步"
        />
      </label>

      <div className="time-fields">
        <label>
          <span>开始时间</span>
          <select
            aria-label="开始时间"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
          >
            {TIME_OPTIONS.slice(0, -1).map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>结束时间</span>
          <select
            aria-label="结束时间"
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
          >
            {TIME_OPTIONS.slice(1).map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button className="primary-button" type="submit">
        创建预约
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
