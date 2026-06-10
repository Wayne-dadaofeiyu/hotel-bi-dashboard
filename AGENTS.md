# 项目上下文

## 项目简介
**酒店智慧经营BI大屏** - 一个专业的数据可视化大屏应用，用于展示酒店集团的经营数据和运营状态。

## 技术栈

- **框架**: React 19 + Vite 7
- **语言**: TypeScript 5
- **图表库**: Apache ECharts 6
- **样式方案**: styled-components + CSS-in-JS
- **布局**: CSS Grid + Flexbox
- **后端**: Express (用于静态文件服务)

## 目录结构

```
├── scripts/            # 构建与启动脚本
│   ├── build.sh        # 构建脚本
│   ├── dev.sh          # 开发环境启动脚本
│   ├── prepare.sh      # 预处理脚本
│   └── start.sh        # 生产环境启动脚本
├── server/             # 服务端逻辑
│   ├── routes/         # API 路由
│   ├── server.ts       # Express 服务入口
│   └── vite.ts         # Vite 中间件集成
├── src/                # 前端源码
│   ├── components/     # React 组件
│   │   ├── charts/     # 图表组件
│   │   │   ├── RevenueChart.tsx           # 营收趋势图
│   │   │   ├── OccupancyChart.tsx         # 入住率趋势图
│   │   │   ├── RoomTypeChart.tsx          # 房型分布图
│   │   │   ├── GuestSourceChart.tsx       # 客源分析图
│   │   │   ├── KPIBoard.tsx               # 核心KPI指标板
│   │   │   ├── StoreRanking.tsx           # 门店排名
│   │   │   ├── RealTimeStats.tsx          # 实时运营状态
│   │   │   ├── MonthlyPerformance.tsx     # 月度综合表现
│   │   │   ├── StoreDetail.tsx            # 门店详情
│   │   │   ├── ServiceQualityChart.tsx    # 服务质量雷达图
│   │   │   ├── StaffPerformanceChart.tsx  # 部门绩效图
│   │   │   └── DailyOperations.tsx        # 今日运营任务
│   │   ├── Header.tsx   # 顶部标题区
│   │   ├── Footer.tsx   # 底部预警区
│   │   ├── LeftPanel.tsx   # 左侧集团管控区
│   │   ├── CenterPanel.tsx # 中间核心指标区
│   │   └── RightPanel.tsx  # 右侧单店执行区
│   ├── data/           # 数据文件
│   │   ├── mockData.json  # 初始模拟数据（旧版）
│   │   ├── data.js        # 完整业务数据（新版）
│   │   └── data.types.ts  # 数据类型定义
│   ├── styles/         # 样式文件
│   │   └── global.css  # 全局样式
│   ├── App.tsx         # 主应用组件
│   └── index.tsx       # 入口文件
├── index.html          # 入口 HTML
├── package.json        # 项目依赖管理
├── tsconfig.json       # TypeScript 配置
└── vite.config.ts      # Vite 配置
```

## 页面布局

- **Header (80px)**: 顶部标题区，显示项目名称、日期时间
- **Main (calc(100vh - 160px))**: 主体内容区
  - **LeftPanel (30%)**: 集团管控区 - 营收趋势、入住率、房型分布、客源分析
  - **CenterPanel (40%)**: 核心指标区 - KPI指标、门店排名、实时状态、月度表现
  - **RightPanel (30%)**: 单店执行区 - 门店详情、服务质量、部门绩效、运营任务
- **Footer (80px)**: 底部预警区，滚动显示系统预警信息

## 图表类型

1. **柱状图**: 营收趋势、部门绩效
2. **折线图**: 入住率趋势、月度表现
3. **环形图**: 房型分布、客源分析
4. **雷达图**: 服务质量评分

## 交互功能

- 鼠标悬停显示图表详情
- 点击门店切换数据视图
- 预警信息滚动展示

## 开发规范

### 包管理规范
**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。

**常用命令**：
- 安装依赖：`pnpm add <package>`
- 安装开发依赖：`pnpm add -D <package>`
- 安装所有依赖：`pnpm install`
- 移除依赖：`pnpm remove <package>`

### 样式规范
- 使用 styled-components 进行组件样式管理
- 全局样式定义在 `src/styles/global.css`
- 主题色：深蓝色背景 (#0a1628)，科技蓝强调色 (#00d4ff)

### 组件规范
- 所有组件使用 TypeScript 编写
- 图表组件统一放在 `src/components/charts/` 目录
- 使用 ECharts 进行图表渲染，支持响应式调整

## 数据文件说明

### data.js - 完整业务数据
包含14个数据模块，所有数据严格按照方案文档定义：

| 数据模块 | 说明 | 主要字段 |
|---------|------|---------|
| headerData | 核心指标数据 | 今日营收、同比增长、入住率、ADR、RevPAR、GOP毛利率 |
| storeData | 6店业绩数据 | 营收、入住率、RevPAR、GOP率、排名（喜来登店/机场店/人民路店/杨家坪店/万科里店/国汇店）|
| channelData | 客源渠道数据 | 大客户/协议单位、OTA、TMC商旅、新媒体、微信小程序、散客 |
| memberData | 会员数据 | 会员总规模、新增会员、复购率、消费占比 |
| revenueStructure | 营收结构数据 | 外层（客房/早餐/西餐/水疗/会议）、内层（长租/短租）|
| supplyChain | 供应链数据 | 布草损耗率、能耗成本、食材采购、库存周转 |
| roomStatus | 实时房态数据 | 可售房、在住房（长租/短租）、脏房、预抵预离 |
| storeDailyData | 单店经营数据 | 营收、入住率、ADR、渠道分布 |
| serviceQuality | 服务质量数据 | NPS评分、好评率、差评率、响应时长、工单完成率 |
| businessConversion | 业态转化数据 | 客房→早餐/西餐/水疗/会议转化率 |
| energyEfficiency | 能耗人效数据 | 日均能耗、单房能耗、人效 |
| prediction | AI预测数据 | 30天入住率预测、周末/工作日差异、收益建议 |
| warningData | 预警数据 | 低入住时段、能耗异常、客诉超时、库存预警 |
| updateRules | 更新规则 | 营收/入住率/房态波动规则 |

### 模拟动态更新函数
```javascript
// 营收数据波动（±1%，保持排名）
simulateRevenueUpdate(stores)

// 入住率数据波动（±0.5%，保持排名）
simulateOccupancyUpdate(stores)

// 房态数据波动（±1-2间，总数守恒）
simulateRoomStatusUpdate(roomStatusData)

// 综合实时更新
simulateRealTimeUpdate(allData)
```

### 数据使用示例
```javascript
import { 
  storeData, 
  channelData, 
  getStoreByName,
  simulateRevenueUpdate 
} from './data/data';

// 获取门店数据
const store = getStoreByName('喜来登店');

// 模拟实时更新
const updatedStores = simulateRevenueUpdate(storeData);
```

### 门店列表（严格按方案，禁止虚构）
1. 喜来登店 - 155间房
2. 机场店 - 132间房
3. 人民路店 - 125间房
4. 杨家坪店 - 106间房
5. 万科里店 - 92间房
6. 国汇店 - 80间房
