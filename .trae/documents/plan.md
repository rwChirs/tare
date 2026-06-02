# 抽奖网站开发实施计划

## 计划概述

基于已确认的 PRD 和技术架构文档，按以下步骤实施抽奖网站的开发。

---

## 实施步骤

### 步骤 1：初始化 React + TypeScript + Vite 项目

- 使用 `pnpm create vite-init@latest . --template react-ts --force` 初始化项目
- 安装依赖：`pnpm install`
- 安装额外依赖：`zustand`、`lucide-react`、`react-router-dom`
- 验证项目可正常启动

### 步骤 2：实现全局样式和毛玻璃主题系统

**文件**：`src/index.css`

- 在 Tailwind 基础上添加自定义 CSS：
  - 深蓝紫渐变背景变量（`--bg-start: #0a0a1a`, `--bg-end: #1a0a2e`）
  - 金色/琥珀色主题色变量（`--gold: #f0c060`, `--gold-light: #f5d78c`）
  - 毛玻璃样式类 `.glass`：`background: rgba(255,255,255,0.06)` + `backdrop-filter: blur(20px)` + `border: 1px solid rgba(255,255,255,0.1)` + `border-radius: 16px`
  - 毛玻璃高亮变体 `.glass-highlight`：悬浮时边框变亮、背景微微变亮
  - 脉冲呼吸动画 `@keyframes pulse-glow`
  - 金色渐变文字样式 `.text-gold`
  - 引入 Google Fonts：`Cinzel`（标题字体）、`DM Sans`（正文字体）

### 步骤 3：实现背景粒子动画组件

**文件**：`src/components/Background.tsx`

- 使用纯 CSS + 少量 JS 实现星空/光点粒子背景
- 用 `useEffect` 创建多个绝对定位的 `<div>` 粒子元素
- 每个粒子有随机大小（2~6px）、随机位置、随机透明度、随机动画延迟
- CSS `@keyframes float` 实现粒子缓慢上升 + 闪烁效果
- 粒子颜色为金色和白色混合

### 步骤 4：实现 Zustand 状态管理 Store

**文件**：`src/store/useLotteryStore.ts`

```typescript
interface Ticket {
  id: number;
  number: string; // "001" ~ "200"
  isWinner: boolean;
}

interface LotteryState {
  tickets: Ticket[];
  isDrawing: boolean;
  winner: Ticket | null;
  highlightedIndex: number | null;
  showResult: boolean;
}
```

- 初始化时生成 200 张奖券（编号 001~200）
- `startDraw()`：设置 `isDrawing = true`，执行动画序列
- `resetDraw()`：清除中奖结果，重置状态
- `closeResult()`：关闭弹窗，保留中奖标记

### 步骤 5：实现单张奖券卡片组件

**文件**：`src/components/TicketCard.tsx`

- Props：`ticket: Ticket`, `isHighlighted: boolean`, `isWinner: boolean`
- 毛玻璃卡片样式（`.glass`）
- 显示编号文字（居中）
- 高亮状态：金色边框 + 发光阴影 + `scale(1.08)` 放大
- 中奖状态：持续的金色脉冲动画 + 边框发光
- 悬浮效果：`hover:scale-105` + 边框微微亮起
- 过渡动画：`transition-all duration-300`

### 步骤 6：实现奖券网格组件

**文件**：`src/components/TicketGrid.tsx`

- 从 store 获取 `tickets`、`highlightedIndex`、`winner`
- 响应式网格布局：
  - `lg: grid-cols-10`（桌面端 10 列）
  - `md: grid-cols-8`（平板端 8 列）
  - `grid-cols-5`（手机端 5 列）
- 渲染 200 张 `TicketCard`，传递对应的 `isHighlighted` 和 `isWinner` 状态

### 步骤 7：实现抽奖按钮组件

**文件**：`src/components/DrawButton.tsx`

- 大尺寸按钮：`px-12 py-5 text-xl font-bold rounded-2xl`
- 金色渐变背景：`bg-gradient-to-r from-amber-500 to-yellow-400`
- 发光阴影：`shadow-[0_0_30px_rgba(240,192,96,0.4)]`
- 脉冲呼吸动画（`animate-pulse-glow`）
- 悬浮效果：`hover:scale-105 hover:shadow-[0_0_50px_rgba(240,192,96,0.6)]` + `translateY(-2px)`
- 抽奖中状态：按钮禁用（`disabled`），文字变为 "抽奖中..."，显示加载旋转图标
- 使用 `lucide-react` 的 `Sparkles` 图标

### 步骤 8：实现抽奖动画覆盖层

**文件**：`src/components/AnimationOverlay.tsx`

- 当 `isDrawing` 为 true 时渲染
- 依赖 store 的 `highlightedIndex` 变化来驱动视觉更新
- 动画流程（在 store 的 `startDraw` 中控制）：
  1. 阶段 1（0~1.5s）：每 50ms 随机切换 `highlightedIndex`，快速轮播
  2. 阶段 2（1.5~2.3s）：间隔增大至 80ms~120ms
  3. 阶段 3（2.3~3.0s）：间隔增大至 200ms~350ms，模拟减速停止
  4. 停止后：确定 `winner`，`isDrawing = false`，`showResult = true`

### 步骤 9：实现中奖结果弹窗

**文件**：`src/components/ResultModal.tsx`

- 当 `showResult` 为 true 时渲染
- 毛玻璃大弹窗，居中显示
- 背景遮罩：`bg-black/60 backdrop-blur-sm`
- 弹窗内容：
  - 顶部装饰：金色光晕 + 星星图标（lucide `Sparkles`）
  - 中奖编号大字（`text-7xl font-bold text-gold`）
  - 庆祝文字 "恭喜中奖！"
  - 底部两个按钮：
    - "再来一次"：调用 `resetDraw()`
    - "关闭"：调用 `closeResult()`
- 进入动画：`scale(0.8) → scale(1)` + `opacity 0→1`（`transition-all duration-500`）
- 粒子庆祝效果：弹窗打开时触发金色粒子从中心向外爆发

### 步骤 10：实现抽奖主页面

**文件**：`src/pages/LotteryPage.tsx`

- 组合所有组件：
  - `<Background />`
  - 标题区毛玻璃卡片："LUCKY DRAW" + 副标题
  - `<TicketGrid />`
  - `<DrawButton />`
  - `<AnimationOverlay />`
  - `<ResultModal />`
- 布局：`min-h-screen flex flex-col items-center justify-center` + 内边距

### 步骤 11：配置路由和入口

**文件**：`src/App.tsx`、`src/main.tsx`

- 使用 `react-router-dom` 配置路由
- `/` 路由指向 `LotteryPage`

### 步骤 12：测试验证和启动预览

- 运行 `npm run dev` 启动开发服务器
- 验证：
  - 页面正常渲染 200 张奖券
  - 毛玻璃效果正常显示
  - 点击抽奖按钮触发动画
  - 动画流畅（60fps）
  - 中奖弹窗正确显示
  - 响应式布局在不同尺寸下正常
- 使用 `OpenPreview` 展示预览链接

---

## 技术细节

### 关键动画实现

```css
/* 脉冲发光 */
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(240,192,96,0.3); }
  50% { box-shadow: 0 0 40px rgba(240,192,96,0.6); }
}

/* 粒子漂浮 */
@keyframes float {
  0% { transform: translateY(0) scale(1); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
}
```

### 抽奖逻辑核心

抽奖逻辑在 store 的 `startDraw` 中实现，使用 `setTimeout` 链式调用实现变速轮播，最终随机选取中奖奖券。动画总时长约 3 秒。

---

## 文件清单

| 文件路径 | 操作 | 说明 |
|----------|------|------|
| `src/index.css` | 修改 | 全局样式 + 毛玻璃 + 动画 |
| `src/components/Background.tsx` | 新建 | 背景粒子效果 |
| `src/store/useLotteryStore.ts` | 新建 | 状态管理 |
| `src/components/TicketCard.tsx` | 新建 | 单张奖券卡片 |
| `src/components/TicketGrid.tsx` | 新建 | 奖券网格 |
| `src/components/DrawButton.tsx` | 新建 | 抽奖按钮 |
| `src/components/AnimationOverlay.tsx` | 新建 | 动画覆盖层 |
| `src/components/ResultModal.tsx` | 新建 | 中奖弹窗 |
| `src/pages/LotteryPage.tsx` | 新建 | 抽奖主页面 |
| `src/App.tsx` | 修改 | 路由配置 |
| `src/main.tsx` | 修改 | 入口文件 |