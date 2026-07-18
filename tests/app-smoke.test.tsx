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

  it("creates a booking and shows a success message", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "项目同步");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("已为长江会议室创建「项目同步」预约");
    expect(screen.getByText("项目同步")).toBeInTheDocument();
  });

  it("rejects a conflicting booking without adding it", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText("开始时间"), "10:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "11:00");
    await user.type(screen.getByLabelText("预约标题"), "冲突会议");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("10:00—11:00 已有预约");
    expect(screen.queryByText("冲突会议")).not.toBeInTheDocument();
  });

  it("cancels a booking and can reset the presentation fixture", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "取消预约：团队晨会" }));
    expect(screen.getByRole("status")).toHaveTextContent("已取消「团队晨会」预约");
    expect(screen.queryByText("团队晨会")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "重置演示数据" }));
    expect(screen.getByRole("status")).toHaveTextContent("请选择会议室和时间段");
    expect(screen.getByText("团队晨会")).toBeInTheDocument();
  });

  it("shows a validation error when the end time is not after the start time", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText("开始时间"), "11:00");
    await user.selectOptions(screen.getByLabelText("结束时间"), "10:00");
    await user.type(screen.getByLabelText("预约标题"), "时间错误");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("结束时间必须晚于开始时间");
    expect(screen.queryByText("时间错误")).not.toBeInTheDocument();
  });
});
