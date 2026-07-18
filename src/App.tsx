import { useState } from "react";
import { BookingBoard } from "./components/BookingBoard";
import { BookingForm } from "./components/BookingForm";
import { DEMO_DATE, freshSeedBookings } from "./data/seed-bookings";
import {
  roomName,
  type BookingDraft,
  type BookingValidationResult,
  validateBooking,
} from "./domain/booking";

interface Notice {
  tone: "neutral" | "success" | "error";
  message: string;
}

const INITIAL_NOTICE: Notice = {
  tone: "neutral",
  message: "页面骨架已就绪，预约业务行为将在 Demo 中由 Codex 实现。",
};

function validationMessage(
  result: Exclude<BookingValidationResult, { kind: "valid" }>,
  draft: BookingDraft,
): string {
  switch (result.kind) {
    case "title-required":
      return "请输入预约标题";
    case "title-too-long":
      return "预约标题不能超过 30 个字符";
    case "invalid-time-range":
      return "结束时间必须晚于开始时间";
    case "duration-too-long":
      return "单次预约最长 2 小时";
    case "booking-conflict":
      return `${roomName(draft.roomId)}在该时间段已有预约`;
  }
}

function App() {
  const [bookings, setBookings] = useState(freshSeedBookings);
  const [notice, setNotice] = useState<Notice>(INITIAL_NOTICE);

  function handleCreate(draft: BookingDraft) {
    const result = validateBooking(bookings, draft);

    if (result.kind !== "valid") {
      setNotice({ tone: "error", message: validationMessage(result, draft) });
      return;
    }

    setBookings((currentBookings) => [
      ...currentBookings,
      {
        id: `booking-${Date.now()}`,
        ...draft,
        title: result.title,
      },
    ]);
    setNotice({
      tone: "success",
      message: `已创建「${result.title}」${draft.startTime} — ${draft.endTime}`,
    });
  }

  function handleCancel(bookingId: string) {
    const booking = bookings.find((item) => item.id === bookingId);

    if (!booking) {
      return;
    }

    setBookings((currentBookings) =>
      currentBookings.filter((item) => item.id !== bookingId),
    );
    setNotice({
      tone: "success",
      message: `已取消「${booking.title}」`,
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
