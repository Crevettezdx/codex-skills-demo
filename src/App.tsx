import { useState } from "react";
import { BookingBoard } from "./components/BookingBoard";
import { BookingForm } from "./components/BookingForm";
import { DEMO_DATE, freshSeedBookings } from "./data/seed-bookings";
import type { BookingDraft } from "./domain/booking";

interface Notice {
  tone: "neutral" | "success" | "error";
  message: string;
}

const INITIAL_NOTICE: Notice = {
  tone: "neutral",
  message: "页面骨架已就绪，预约业务行为将在 Demo 中由 Codex 实现。",
};

function App() {
  const [bookings, setBookings] = useState(freshSeedBookings);
  const [notice, setNotice] = useState<Notice>(INITIAL_NOTICE);

  function handleCreate(_draft: BookingDraft) {
    setNotice({
      tone: "neutral",
      message: "创建预约尚未实现，这是两个实验分支的共同起点。",
    });
  }

  function handleCancel(_bookingId: string) {
    setNotice({
      tone: "neutral",
      message: "取消预约尚未实现，这是两个实验分支的共同起点。",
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
