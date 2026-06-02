## 1. 架构设计

```mermaid
graph TD
    subgraph Frontend["前端层 (React + Vite)"]
        App["App.tsx\n根组件"]
        LotteryPage["LotteryPage\n抽奖主页面"]
        TicketGrid["TicketGrid\n奖券网格组件"]
        TicketCard["TicketCard\n单张奖券卡片"]
        DrawButton["DrawButton\n抽奖按钮"]
        AnimationOverlay["AnimationOverlay\n动画覆盖层"]
        ResultModal["ResultModal\n中奖弹窗"]
        Background["Background\n背景粒子效果"]
        useLottery["useLotteryStore\nZustand 状态管理"]
    end

    App --> LotteryPage
    LotteryPage --> Background
    LotteryPage --> TicketGrid
    LotteryPage --> DrawButton
    LotteryPage --> AnimationOverlay
    LotteryPage --> ResultModal
    TicketGrid --> TicketCard
    useLottery --> LotteryPage
    useLottery --> DrawButton
    useLottery --> AnimationOverlay
    useLottery --> ResultModal
```

## 2. 技术选型

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3 + 自定义 CSS（毛玻璃特效、动画 keyframes）
- **状态管理**：Zustand
- **图标库**：lucide-react
- **后端**：无（纯前端应用，数据为静态 Mock）

## 3. 项目结构

```
src/
├── components/
│   ├── Background.tsx          # 背景粒子动画
│   ├── TicketCard.tsx          # 单张奖券卡片
│   ├── TicketGrid.tsx          # 奖券网格
│   ├── DrawButton.tsx          # 抽奖按钮
│   ├── AnimationOverlay.tsx    # 抽奖动画覆盖层
│   └── ResultModal.tsx         # 中奖结果弹窗
├── store/
│   └── useLotteryStore.ts      # Zustand 状态管理
├── pages/
│   └── LotteryPage.tsx         # 抽奖主页面
├── App.tsx                     # 根组件
├── main.tsx                    # 入口文件
└── index.css                   # 全局样式 + Tailwind + 自定义动画
```

## 4. 路由定义

| 路由 | 用途 |
|------|------|
| / | 抽奖主页 |

## 5. 状态管理设计

```typescript
interface LotteryState {
  tickets: Ticket[];            // 200张奖券 [{ id: 1, number: '001' }, ...]
  isDrawing: boolean;           // 是否正在抽奖中
  winner: Ticket | null;        // 中奖奖券
  highlightedIndex: number;     // 当前动画高亮的奖券索引
  showResult: boolean;          // 是否显示结果弹窗
  startDraw: () => void;        // 开始抽奖
  resetDraw: () => void;        // 重置抽奖
  closeResult: () => void;      // 关闭结果弹窗
}
```

## 6. 抽奖动画流程

1. 用户点击 "开始抽奖" → `isDrawing = true`
2. 启动高亮轮播：每 50ms 随机切换 `highlightedIndex`
3. 1.5 秒后开始减速：间隔逐渐增大（50ms → 80ms → 120ms → 200ms → 350ms）
4. 总共约 3 秒后停止，随机确定 `winner`
5. 设置 `showResult = true`，弹出中奖弹窗 + 粒子庆祝动画