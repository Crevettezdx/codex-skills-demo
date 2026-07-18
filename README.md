# Codex Skills Demo

一个用于技术分享的受控实验仓库：从相同的代码和需求起点出发，对比 Codex 默认工作方式与 Matt Pocock Skills 工作流。

## 当前状态

`main` 是两个实验分支的共同起点：

- 会议室预约看板的页面骨架已经完成。
- 演示日期和预约数据已经固定。
- 创建预约和取消预约的业务行为刻意留空。
- 产品输入位于 [`docs/PRODUCT-BRIEF.md`](docs/PRODUCT-BRIEF.md)。

## 本地运行

```bash
npm install
npm run dev
```

访问 Vite 输出的本地地址即可查看页面。

## 验证

```bash
npm test
npm run typecheck
npm run build
```

## 实验分支

在 `main` 验证并打上 `demo-start` 标签后，创建：

- `demo/baseline`：使用默认 Codex 流程完成同一个需求。
- `demo/with-skills`：使用 `grill-with-docs → to-spec → implement` 完成需求。

演示者的规则答案、验收场景和评价表不进入 `main`，避免污染实验上下文。
