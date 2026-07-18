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

  it("makes the unimplemented starting point explicit", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("预约标题"), "项目同步");
    await user.click(screen.getByRole("button", { name: "创建预约" }));

    expect(screen.getByRole("status")).toHaveTextContent("创建预约尚未实现");
    expect(screen.queryByText("项目同步")).not.toBeInTheDocument();
  });

  it("can reset the presentation fixture", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "取消预约：团队晨会" }));
    expect(screen.getByRole("status")).toHaveTextContent("取消预约尚未实现");

    await user.click(screen.getByRole("button", { name: "重置演示数据" }));
    expect(screen.getByRole("status")).toHaveTextContent("页面骨架已就绪");
    expect(screen.getByText("团队晨会")).toBeInTheDocument();
  });
});
