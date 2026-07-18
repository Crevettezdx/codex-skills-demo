import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

describe("demo skeleton", () => {
  it("renders the booking workspace and fixed seed data", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "让会议，为协作留出空间。" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("会议室")).toBeInTheDocument();
    expect(screen.getByText("团队晨会")).toBeInTheDocument();
    expect(screen.getByText("需求评审")).toBeInTheDocument();
    expect(screen.getByText("设计讨论")).toBeInTheDocument();
  });

  it("creates a booking and confirms its title and time range", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "项目同步");
    await user.selectOptions(screen.getByLabelText("开始时间"), "11:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "12:00");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("已创建「项目同步」11:00 — 12:00");
    expect(screen.getByText("项目同步")).toBeInTheDocument();
  });

  it("rejects a booking whose end time is not later than its start time", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "无效时间");
    await user.selectOptions(screen.getByLabelText("开始时间"), "12:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "11:00");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("结束时间必须晚于开始时间");
    expect(screen.queryByText("无效时间")).not.toBeInTheDocument();
  });

  it("rejects a booking longer than two hours", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "超长会议");
    await user.selectOptions(screen.getByLabelText("开始时间"), "09:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "11:30");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("单次预约最长 2 小时");
    expect(screen.queryByText("超长会议")).not.toBeInTheDocument();
  });

  it("rejects a booking whose title is empty after trimming", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "   ");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("请输入预约标题");
  });

  it("rejects a booking whose title exceeds 30 characters", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "超".repeat(31));
    await user.selectOptions(screen.getByLabelText("开始时间"), "11:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "12:00");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("预约标题不能超过 30 个字符");
  });

  it("accepts a title of 30 user-visible emoji characters", async () => {
    const user = userEvent.setup();
    const title = "😀".repeat(30);
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), title);
    await user.selectOptions(screen.getByLabelText("开始时间"), "11:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "12:00");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent(`已创建「${title}」11:00 — 12:00`);
  });

  it("rejects a booking that overlaps an existing booking in the same room", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "冲突会议");
    await user.selectOptions(screen.getByLabelText("开始时间"), "10:30");
    await user.selectOptions(screen.getByLabelText("结束时间"), "11:30");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("长江会议室在该时间段已有预约");
    expect(screen.queryByText("冲突会议")).not.toBeInTheDocument();
  });

  it("allows a booking in another room during an occupied time range", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText("会议室"), "yellow-river");
    await user.type(screen.getByLabelText("预约标题"), "并行会议");
    await user.selectOptions(screen.getByLabelText("开始时间"), "13:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "14:00");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("已创建「并行会议」13:00 — 14:00");
    expect(screen.getByText("并行会议")).toBeInTheDocument();
  });

  it("can reset the presentation fixture", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "取消预约：团队晨会" }));
    expect(screen.getByRole("status")).toHaveTextContent("已取消「团队晨会」");
    expect(screen.queryByText("团队晨会")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "重置演示数据" }));
    expect(screen.getByRole("status")).toHaveTextContent("页面骨架已就绪");
    expect(screen.getByText("团队晨会")).toBeInTheDocument();
  });
});
