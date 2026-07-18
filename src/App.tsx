import { useState } from "react";
import { BookingBoard } from "./components/BookingBoard";
import { BookingForm } from "./components/BookingForm";
import { DEMO_DATE, freshSeedBookings } from "./data/seed-bookings";
import {
  bookingConflict,
  bookingValidationError,
  roomName,
  type BookingDraft,
} from "./domain/booking";

interface Notice {
  tone: "neutral" | "success" | "error";
  message: string;
}

const INITIAL_NOTICE: Notice = {
  tone: "neutral",
  message: "请选择会议室和时间段，创建下一次协作预约。",
};

function App() {
  const [bookings, setBookings] = useState(freshSeedBookings);
  const [notice, setNotice] = useState<Notice>(INITIAL_NOTICE);

  function handleCreate(draft: BookingDraft) {
    const validationError = bookingValidationError(draft);
    if (validationError) {
      setNotice({ tone: "error", message: validationError });
      return;
    }

    const conflict = bookingConflict(draft, bookings);
    if (conflict) {
      setNotice({
        tone: "error",
        message: `${roomName(draft.roomId)}在 ${conflict.startTime}—${conflict.endTime} 已有预约，无法创建。`,
      });
      return;
    }

    const booking = {
      ...draft,
      id: `booking-${Date.now()}-${bookings.length + 1}`,
      title: draft.title.trim(),
    };
    setBookings((currentBookings) => [...currentBookings, booking]);
    setNotice({
      tone: "success",
      message: `已为${roomName(booking.roomId)}创建「${booking.title}」预约。`,
    });
  }

  function handleCancel(bookingId: string) {
    const booking = bookings.find((item) => item.id === bookingId);
    if (!booking) {
      setNotice({ tone: "error", message: "未找到要取消的预约。" });
      return;
    }

    setBookings((currentBookings) =>
      currentBookings.filter((item) => item.id !== bookingId),
    );
    setNotice({
      tone: "success",
      message: `已取消「${booking.title}」预约。`,
    });
  }

  function handleReset() {
    setBookings(freshSeedBookings());
    setNotice(INITIAL_NOTICE);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">M</div>
          <div>
            <strong>Meetboard</strong>
            <span>会议空间管理</span>
          </div>
        </div>
        <div className="date-block">
          <span>演示日期</span>
          <strong>{DEMO_DATE}</strong>
        </div>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow">CODEX SKILLS DEMO</span>
          <h1>让会议，为协作留出空间。</h1>
          <p>
            同一份需求、同一个代码起点，用真实交互比较默认 Codex 流程与 Skills 工作流。
          </p>
        </div>
        <button className="reset-button" type="button" onClick={handleReset}>
          重置演示数据
        </button>
      </section>

      <section className="workspace">
        <aside>
          <BookingForm onSubmit={handleCreate} />
          <div className={`notice ${notice.tone}`} role="status">
            <span className="notice-icon" aria-hidden="true">i</span>
            <p>{notice.message}</p>
          </div>
        </aside>
        <BookingBoard bookings={bookings} onCancel={handleCancel} />
      </section>

      <footer>
        <span>固定起点 · 可重复实验 · 独立验收</span>
        <span>main / demo-start</span>
      </footer>
    </main>
  );
}

export default App;
