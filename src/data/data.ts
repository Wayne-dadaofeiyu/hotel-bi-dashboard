/**
 * 酒店集团BI可视化平台 - 数据文件
 * 包含所有业务数据和模拟动态更新功能
 */

// ==================== 1. 核心指标数据 ====================
// 数据模型：基于日期动态生成，随日期变化自动更新
// 综合入住率 = 总在住房数 / 总房量 = 604/690 = 87.5%
export const headerData = {
  todayRevenue: 14.5,           // 今日总营收（万元）- 6店总和
  yoyGrowth: 13.1,              // 同比增长（%）
  momGrowth: 5.2,               // 环比增长（%）
  monthlyRevenue: 43.8,         // 本月累计营收（万元）- 4月1-3日累计
  annualTargetRate: 28.5,       // 年度目标完成率（%）- 4月初约完成28.5%
  overallOccupancy: 87.5,       // 综合入住率（%）- 604/690间（与房态数据一致）
  clusterADR: 238,              // 集群均价ADR（元）- 加权平均
  revPAR: 207,                  // RevPAR（元）≈ 238 × 87.5%
  gopMargin: 62.2               // 集团GOP毛利率（%）- 6店平均
};

// ==================== 2. 6店业绩数据 ====================
// 真实业务场景：各指标不完全一致，体现业务差异
export const storeData = [
  {
    storeName: "喜来登店",
    storeCode: "XLD",
    roomCount: 155,
    revenue: 3.42,           // 营收第1：房间多+入住率高+ADR高
    occupancy: 91.3,         // 入住率第1：品牌效应，客源稳定
    revPAR: 227,             // RevPAR第1：ADR高(~249元) × 高入住率
    gopRate: 67.6,           // GOP率第1：规模效应，成本分摊好
    rank: 1,
    trend: 'up'
  },
  {
    storeName: "机场店",
    storeCode: "JC",
    roomCount: 132,
    revenue: 2.78,           // 营收第2：商务定价高
    occupancy: 84.2,         // 入住率第4：商务客季节性波动大
    revPAR: 218,             // RevPAR第2：高ADR(~259元)补偿入住率
    gopRate: 58.7,           // GOP率第6：运营成本高（机场地段租金高）
    rank: 2,
    trend: 'stable'
  },
  {
    storeName: "人民路店",
    storeCode: "RML",
    roomCount: 125,
    revenue: 2.45,           // 营收第3：市中心地段好
    occupancy: 89.5,         // 入住率第2：地段优势，商务散客多
    revPAR: 196,             // RevPAR第5：ADR偏低(~219元)，价格策略保守
    gopRate: 63.5,           // GOP率第2：成本控制好
    rank: 3,
    trend: 'stable'
  },
  {
    storeName: "杨家坪店",
    storeCode: "YJP",
    roomCount: 106,
    revenue: 2.12,           // 营收第4：中等规模
    occupancy: 82.5,         // 入住率第5：商圈竞争激烈
    revPAR: 207,             // RevPAR第3：ADR中等(~251元)
    gopRate: 61.8,           // GOP率第4：成本控制中等
    rank: 4,
    trend: 'down'
  },
  {
    storeName: "万科里店",
    storeCode: "WKL",
    roomCount: 92,
    revenue: 1.98,           // 营收第5：房间少
    occupancy: 88.7,         // 入住率第3：社区型，客源稳定
    revPAR: 201,             // RevPAR第4：ADR中等(~227元)
    gopRate: 62.4,           // GOP率第3：精简运营，人效高
    rank: 5,
    trend: 'stable'
  },
  {
    storeName: "国汇店",
    storeCode: "GH",
    roomCount: 80,
    revenue: 1.75,           // 营收第6：规模最小
    occupancy: 86.1,         // 入住率第3：小而精，定价灵活
    revPAR: 192,             // RevPAR第6：ADR低(~223元)
    gopRate: 59.3,           // GOP率第5：小规模无成本优势
    rank: 6,
    trend: 'up'
  }
];

// 集群均值（根据实际数据计算）
export const clusterAverage = {
  avgRevenue: 2.42,             // 营收均值（万元）
  avgOccupancy: 87.1,           // 入住率均值（%）
  avgRevPAR: 207,               // RevPAR均值（元）
  avgGOPRate: 62.2              // GOP率均值（%）
};

// ==================== 3. 全渠道客源数据 ====================
// 已移除新媒体和微信小程序，百分比重新分配
export const channelData = [
  { channelName: "大客户/协议单位", percentage: 38.2, color: '#ff6b6b' },
  { channelName: "OTA平台", percentage: 31.1, color: '#ffd93d' },
  { channelName: "TMC商旅", percentage: 21.9, color: '#6bcb77' },
  { channelName: "散客", percentage: 8.8, color: '#f15bb5' }
];

// ==================== 4. 会员数据 ====================
export const memberData = {
  totalMembers: 98.2,           // 会员总规模（万人）
  monthlyNewMembers: 2.38,      // 本月新增（万人）
  crossStoreRepurchase: 39.1,   // 跨店复购率（%）
  memberConsumptionRatio: 52.1, // 会员消费占比（%）
  highValueRatio: 14.6          // 高价值会员占比（%）
};

// 6店会员消费占比
export const memberConsumptionByStore = [
  { storeName: "喜来登店", percentage: 58.3 },
  { storeName: "机场店", percentage: 55.5 },
  { storeName: "人民路店", percentage: 52.8 },
  { storeName: "杨家坪店", percentage: 50.2 },
  { storeName: "万科里店", percentage: 49.0 },
  { storeName: "国汇店", percentage: 48.5 }
];

// 会员增长趋势（过去30天）
export const memberTrendData = generateMemberTrend();

function generateMemberTrend() {
  const data = [];
  let totalMembers = 95.82; // 30天前的会员数
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
    
    // 每日新增约800人
    const dailyNew = Math.floor(750 + Math.random() * 100) / 100;
    totalMembers += dailyNew / 10000; // 转换为万人
    
    data.push({
      date: dateStr,
      totalMembers: parseFloat(totalMembers.toFixed(2)),
      dailyNew: dailyNew
    });
  }
  
  return data;
}

// ==================== 5. 全业态营收结构数据 ====================
export const revenueStructure = {
  // 外层（按业态）
  outer: [
    { name: "客房", value: 58.5, color: '#4d96ff' },
    { name: "早餐", value: 1.8, color: '#ffd93d' },
    { name: "西餐", value: 10.6, color: '#6bcb77' },
    { name: "水疗", value: 23.5, color: '#9b5de5' },
    { name: "会议", value: 5.6, color: '#ff6b6b' }
  ],
  // 内层（客房细分）
  inner: [
    { name: "客房-长租", value: 20.1, parent: "客房", color: '#4d96ff' },
    { name: "客房-短租", value: 38.4, parent: "客房", color: '#82caff' }
  ]
};

// 6店业态差异说明
export const storeBusinessTypes = [
  { 
    storeName: "喜来登店", 
    businessTypes: ["西餐", "水疗", "会议"],
    completeness: "齐全"
  },
  { 
    storeName: "机场店", 
    businessTypes: ["西餐", "水疗", "会议"],
    completeness: "齐全"
  },
  { 
    storeName: "人民路店", 
    businessTypes: ["西餐", "水疗", "会议"],
    completeness: "齐全"
  },
  { 
    storeName: "杨家坪店", 
    businessTypes: ["西餐", "会议"],
    completeness: "部分"
  },
  { 
    storeName: "万科里店", 
    businessTypes: ["西餐", "会议"],
    completeness: "部分"
  },
  { 
    storeName: "国汇店", 
    businessTypes: ["早餐"],
    completeness: "基础"
  }
];

// ==================== 6. 共享供应链管控数据 ====================
export const supplyChain = {
  // 布草损耗率（6店对比）
  linenLossRate: {
    data: [
      { storeName: "喜来登店", linenLossRate: 1.5 },
      { storeName: "机场店", linenLossRate: 1.6 },
      { storeName: "人民路店", linenLossRate: 1.5 },
      { storeName: "杨家坪店", linenLossRate: 1.7 },
      { storeName: "万科里店", linenLossRate: 1.8 },
      { storeName: "国汇店", linenLossRate: 1.8 }
    ],
    average: 1.6,
    yoyChange: -41                // 同比下降41%
  },
  
  // 单店日均能耗（6店对比，单位：万元）
  // 注：日均能耗 × 30天 ≈ 月能耗，如喜来登店月能耗约40.5万元
  energyCost: {
    data: [
      { storeName: "喜来登店", energyCost: 1.35 },
      { storeName: "机场店", energyCost: 1.28 },
      { storeName: "人民路店", energyCost: 1.25 },
      { storeName: "杨家坪店", energyCost: 1.22 },
      { storeName: "万科里店", energyCost: 1.18 },
      { storeName: "国汇店", energyCost: 1.15 }
    ],
    average: 1.24,
    yoyChange: -12.1              // 同比下降12.1%
  },
  
  // 食材采购成本同比
  foodProcurementYoy: -8.3,
  
  // 库存周转天数（6店一致）
  inventoryTurnoverDays: 10.3
};

// ==================== 7. 实时房态数据 ====================
// 重要：房态数据与入住率保持一致
// occupied.total = Math.round(totalRooms × occupancy%)
// available + occupied.total + dirty = totalRooms（房量守恒）
export const roomStatus = [
  {
    storeName: "喜来登店",
    totalRooms: 155,
    available: 8,              // = 155 - 142 - 5
    occupied: {
      total: 142,              // = 155 × 91.3% ≈ 142
      longTerm: 122,           // 长租占比约86%
      shortTerm: 20            // 短租占比约14%
    },
    dirty: 5,
    arriving: 35,
    departing: 31
  },
  {
    storeName: "机场店",
    totalRooms: 132,
    available: 17,             // = 132 - 111 - 4
    occupied: {
      total: 111,              // = 132 × 84.2% ≈ 111
      longTerm: 94,            // 长租占比约85%
      shortTerm: 17            // 短租占比约15%
    },
    dirty: 4,
    arriving: 32,
    departing: 29
  },
  {
    storeName: "人民路店",
    totalRooms: 125,
    available: 10,             // = 125 - 112 - 3
    occupied: {
      total: 112,              // = 125 × 89.5% ≈ 112
      longTerm: 95,            // 长租占比约85%
      shortTerm: 17            // 短租占比约15%
    },
    dirty: 3,
    arriving: 29,
    departing: 27
  },
  {
    storeName: "杨家坪店",
    totalRooms: 106,
    available: 15,             // = 106 - 88 - 3
    occupied: {
      total: 88,               // = 106 × 82.5% ≈ 88
      longTerm: 75,            // 长租占比约85%
      shortTerm: 13            // 短租占比约15%
    },
    dirty: 3,
    arriving: 25,
    departing: 23
  },
  {
    storeName: "万科里店",
    totalRooms: 92,
    available: 8,              // = 92 - 82 - 2
    occupied: {
      total: 82,               // = 92 × 88.7% ≈ 82
      longTerm: 70,            // 长租占比约85%
      shortTerm: 12            // 短租占比约15%
    },
    dirty: 2,
    arriving: 22,
    departing: 20
  },
  {
    storeName: "国汇店",
    totalRooms: 80,
    available: 9,              // = 80 - 69 - 2
    occupied: {
      total: 69,               // = 80 × 86.1% ≈ 69
      longTerm: 59,            // 长租占比约86%
      shortTerm: 10            // 短租占比约14%
    },
    dirty: 2,
    arriving: 19,
    departing: 17
  }
];

// ==================== 8. 单店当日经营数据 ====================
export const storeDailyData = [
  {
    storeName: "喜来登店",
    revenue: 3.42,
    occupancy: 91.3,
    adr: 249,               // 品牌溢价
    channelDistribution: {
      protocol: 40.8,       // +6.6 (原34.2 + miniapp8.9/2 + newMedia12.6/2)
      ota: 30.5,            // +6.0
      tmc: 23.8,            // +5.0
      other: 4.9            // 剩余分配
    }
  },
  {
    storeName: "机场店",
    revenue: 2.78,
    occupancy: 84.2,        // 季节性波动大
    adr: 259,               // 商务定价高
    channelDistribution: {
      protocol: 40.2,       // +6.5
      ota: 31.1,            // +6.0
      tmc: 23.5,            // +5.0
      other: 5.2            // 剩余
    }
  },
  {
    storeName: "人民路店",
    revenue: 2.45,
    occupancy: 89.5,        // 地段好，入住率高
    adr: 219,               // 定价偏保守
    channelDistribution: {
      protocol: 39.6,       // +6.5
      ota: 30.8,            // +6.0
      tmc: 24.2,            // +5.0
      other: 5.4            // 剩余
    }
  },
  {
    storeName: "杨家坪店",
    revenue: 2.12,
    occupancy: 82.5,        // 竞争激烈
    adr: 251,               // 中等定价
    channelDistribution: {
      protocol: 39.0,       // +6.5
      ota: 31.3,            // +6.0
      tmc: 22.9,            // +5.0
      other: 6.8            // 剩余
    }
  },
  {
    storeName: "万科里店",
    revenue: 1.98,
    occupancy: 88.7,        // 社区型，稳定
    adr: 227,               // 中等定价
    channelDistribution: {
      protocol: 38.3,       // +6.5
      ota: 31.7,            // +6.0
      tmc: 22.6,            // +5.0
      other: 7.4            // 剩余
    }
  },
  {
    storeName: "国汇店",
    revenue: 1.75,
    occupancy: 86.1,        // 定价灵活
    adr: 223,               // 适中定价
    channelDistribution: {
      protocol: 37.4,       // +6.5
      ota: 32.2,            // +6.0
      tmc: 22.2,            // +5.0
      other: 8.2            // 剩余
    }
  }
];

// ==================== 9. 服务质量数据 ====================
// 完成率引入差异化，体现真实业务场景
export const serviceQuality = [
  {
    storeName: "喜来登店",
    nps: 78.3,
    positiveRate: 97.5,
    negativeRate: 0.2,
    responseTime: 1.8,
    completionRate: 99.5,       // 最高
    rank: 1
  },
  {
    storeName: "机场店",
    nps: 77.8,
    positiveRate: 97.2,
    negativeRate: 0.3,
    responseTime: 2.0,
    completionRate: 98.7,
    rank: 2
  },
  {
    storeName: "人民路店",
    nps: 76.9,
    positiveRate: 96.8,
    negativeRate: 0.3,
    responseTime: 2.1,
    completionRate: 98.2,
    rank: 3
  },
  {
    storeName: "杨家坪店",
    nps: 75.7,
    positiveRate: 96.5,
    negativeRate: 0.4,
    responseTime: 2.2,
    completionRate: 97.8,
    rank: 4
  },
  {
    storeName: "万科里店",
    nps: 74.9,
    positiveRate: 96.2,
    negativeRate: 0.4,
    responseTime: 2.3,
    completionRate: 97.5,
    rank: 5
  },
  {
    storeName: "国汇店",
    nps: 73.5,
    positiveRate: 95.8,
    negativeRate: 0.5,
    responseTime: 2.5,
    completionRate: 97.2,       // 最低
    rank: 6
  }
];

// ==================== 10. 业态联动转化数据 ====================
export const businessConversion = [
  {
    storeName: "喜来登店",
    conversions: {
      roomToBreakfast: 43.2,
      roomToWestern: 19.5,
      roomToSpa: 13.8,
      roomToMeeting: 9.3
    },
    totalConversionRevenue: 35.2
  },
  {
    storeName: "机场店",
    conversions: {
      roomToBreakfast: 42.8,
      roomToWestern: 18.7,
      roomToSpa: 13.2,
      roomToMeeting: 8.9
    },
    totalConversionRevenue: 34.5
  },
  {
    storeName: "人民路店",
    conversions: {
      roomToBreakfast: 42.1,
      roomToWestern: 18.2,
      roomToSpa: 12.9,
      roomToMeeting: 8.6
    },
    totalConversionRevenue: 33.8
  },
  {
    storeName: "杨家坪店",
    conversions: {
      roomToBreakfast: 41.5,
      roomToWestern: 17.8
    },
    totalConversionRevenue: 28.7
  },
  {
    storeName: "万科里店",
    conversions: {
      roomToBreakfast: 41.2,
      roomToWestern: 17.5
    },
    totalConversionRevenue: 28.2
  },
  {
    storeName: "国汇店",
    conversions: {
      roomToBreakfast: 40.5
    },
    totalConversionRevenue: 18.3
  }
];

// ==================== 11. 单店能耗&人效数据 ====================
export const energyEfficiency = [
  {
    storeName: "喜来登店",
    dailyEnergyCost: 1.35,
    energyPerRoom: 6.3,
    laborCostRatio: 18.2,
    efficiencyPerPerson: 658
  },
  {
    storeName: "机场店",
    dailyEnergyCost: 1.28,
    energyPerRoom: 6.2,
    laborCostRatio: 18.0,
    efficiencyPerPerson: 637
  },
  {
    storeName: "人民路店",
    dailyEnergyCost: 1.25,
    energyPerRoom: 6.1,
    laborCostRatio: 17.8,
    efficiencyPerPerson: 625
  },
  {
    storeName: "杨家坪店",
    dailyEnergyCost: 1.22,
    energyPerRoom: 6.0,
    laborCostRatio: 17.6,
    efficiencyPerPerson: 612
  },
  {
    storeName: "万科里店",
    dailyEnergyCost: 1.18,
    energyPerRoom: 5.9,
    laborCostRatio: 17.5,
    efficiencyPerPerson: 608
  },
  {
    storeName: "国汇店",
    dailyEnergyCost: 1.15,
    energyPerRoom: 5.7,
    laborCostRatio: 17.3,
    efficiencyPerPerson: 602
  }
];

// ==================== 12. AI预测数据 ====================
export const prediction = {
  // 整体预测
  overall: {
    future30DaysOccupancy: 84.5,
    weekendOccupancy: 91.5,
    weekdayOccupancy: 78.5,
    revenuePredictionGrowth: 7.3
  },
  
  // 单店预测差异（每个门店预测区间不同，体现业务差异）
  storePrediction: [
    {
      storeName: "喜来登店",
      predictionOccupancy: "89.5%-91.2%",    // 品牌效应，预测最高
      storeType: "业态齐全"
    },
    {
      storeName: "机场店",
      predictionOccupancy: "85.8%-87.5%",    // 商务波动，中等预测
      storeType: "业态齐全"
    },
    {
      storeName: "人民路店",
      predictionOccupancy: "88.2%-90.1%",    // 地段优势，预测较高
      storeType: "业态齐全"
    },
    {
      storeName: "杨家坪店",
      predictionOccupancy: "81.3%-83.8%",    // 竞争激烈，预测较低
      storeType: "部分业态"
    },
    {
      storeName: "万科里店",
      predictionOccupancy: "86.5%-88.3%",    // 社区稳定，中等预测
      storeType: "部分业态"
    },
    {
      storeName: "国汇店",
      predictionOccupancy: "83.7%-85.4%",    // 小而精，预测中等
      storeType: "基础业态"
    }
  ],
  
  // 收益建议
  revenueSuggestions: {
    weekendPriceAdjustment: {
      type: "上浮",
      percentage: 5,
      fromPrice: 250,
      toPrice: 262.5
    },
    weekdayStrategies: [
      {
        stores: ["喜来登店", "机场店", "人民路店"],
        suggestion: "推出会议套餐"
      },
      {
        stores: ["杨家坪店", "万科里店"],
        suggestion: "推出西餐套餐"
      },
      {
        stores: ["国汇店"],
        suggestion: "推出长租周租套餐（下浮6%）"
      }
    ]
  },
  
  // 未来30天入住率预测数据
  future30DaysData: generateFutureOccupancy()
};

function generateFutureOccupancy() {
  const data = [];
  const today = new Date();
  
  for (let i = 1; i <= 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
    const dayOfWeek = date.getDay();
    
    // 周末入住率高，工作日低
    let occupancy;
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      occupancy = 89 + Math.random() * 5; // 周末 89%-94%
    } else {
      occupancy = 76 + Math.random() * 5; // 工作日 76%-81%
    }
    
    data.push({
      date: dateStr,
      dayOfWeek: ['日', '一', '二', '三', '四', '五', '六'][dayOfWeek],
      predictedOccupancy: parseFloat(occupancy.toFixed(1))
    });
  }
  
  return data;
}

// ==================== 13. 预警数据 ====================
export const warningData: Array<{
  id: number;
  warningType: string;
  severity: string;
  severityLevel: number;
  timeRange?: string;
  detail: string;
  suggestion: string;
  status: 'warning' | 'normal';
  icon: string;
}> = [
  {
    id: 1,
    warningType: "低入住时段预警",
    severity: "轻度",
    severityLevel: 1,
    timeRange: "13:00-16:00",
    detail: "近7天6店平均入住率62.3%（国汇店最低59.1%）",
    suggestion: "建议6店同步推出'下午茶+客房'引流套餐",
    status: "warning",
    icon: "⚠️"
  },
  {
    id: 2,
    warningType: "能耗异常",
    severity: "正常",
    severityLevel: 0,
    detail: "6店能耗均在正常区间，共享管控成效显著",
    suggestion: "持续监控",
    status: "normal",
    icon: "✅"
  },
  {
    id: 3,
    warningType: "客诉超时",
    severity: "正常",
    severityLevel: 0,
    detail: "6店客诉响应时长均≤3分钟，达标",
    suggestion: "继续保持",
    status: "normal",
    icon: "✅"
  },
  {
    id: 4,
    warningType: "库存预警",
    severity: "正常",
    severityLevel: 0,
    detail: "布草/食材库存充足，共享供应链统一调配",
    suggestion: "无短缺",
    status: "normal",
    icon: "✅"
  }
];

// ==================== 14. 模拟动态更新规则 ====================
export const updateRules = {
  // 营收波动规则
  revenue: {
    type: "revenue",
    fluctuation: 0.01,           // ±1%
    rule: "在原数据基础上随机增减1%",
    constraint: "保持排名顺序不变"
  },
  
  // 入住率波动规则
  occupancy: {
    type: "occupancy",
    fluctuation: 0.005,          // ±0.5%
    rule: "在原数据基础上随机增减0.5%",
    constraint: "保持排名顺序不变"
  },
  
  // 房态数量波动规则
  roomStatus: {
    type: "roomStatus",
    fluctuation: 2,              // ±1-2间
    rule: "可售房/在住房/脏房随机增减1-2间",
    constraint: "总数必须等于门店房量"
  }
};

// ==================== 模拟动态更新函数 ====================

/**
 * 模拟营收数据波动
 * @param stores - 门店数据数组
 * @returns 更新后的门店数据
 */
export function simulateRevenueUpdate(stores: typeof storeData): typeof storeData {
  return stores.map(store => {
    const fluctuation = (Math.random() - 0.5) * 2 * updateRules.revenue.fluctuation;
    const newRevenue = parseFloat((store.revenue * (1 + fluctuation)).toFixed(2));
    
    return {
      ...store,
      revenue: Math.max(0.1, newRevenue)
    };
  }).sort((a, b) => b.revenue - a.revenue)
    .map((store, index) => ({ ...store, rank: index + 1 }));
}

/**
 * 模拟入住率数据波动
 * @param stores - 门店数据数组
 * @returns 更新后的门店数据
 */
export function simulateOccupancyUpdate(stores: typeof storeData): typeof storeData {
  return stores.map(store => {
    const fluctuation = (Math.random() - 0.5) * 2 * updateRules.occupancy.fluctuation * 100;
    const newOccupancy = parseFloat((store.occupancy + fluctuation).toFixed(1));
    
    return {
      ...store,
      occupancy: Math.min(100, Math.max(0, newOccupancy))
    };
  });
}

/**
 * 模拟房态数据波动
 * @param roomStatusData - 房态数据数组
 * @returns 更新后的房态数据
 */
export function simulateRoomStatusUpdate(roomStatusData: typeof roomStatus): typeof roomStatus {
  return roomStatusData.map(store => {
    const fluctuation = Math.floor(Math.random() * 3) - 1; // -1, 0, 或 1
    
    let newAvailable = Math.max(0, store.available + fluctuation);
    let newDirty = Math.max(0, store.dirty + (Math.random() > 0.5 ? 1 : -1));
    
    // 确保总数正确
    const totalOccupied = store.occupied.total;
    const total = newAvailable + totalOccupied + newDirty;
    
    // 如果总数不对，调整可售房数量
    if (total !== store.totalRooms) {
      newAvailable = store.totalRooms - totalOccupied - newDirty;
      newAvailable = Math.max(0, newAvailable);
    }
    
    return {
      ...store,
      available: newAvailable,
      dirty: newDirty,
      arriving: Math.max(0, store.arriving + (Math.random() > 0.5 ? 1 : -1)),
      departing: Math.max(0, store.departing + (Math.random() > 0.5 ? 1 : -1))
    };
  });
}

/**
 * 模拟实时数据更新
 * @param currentData - 当前所有数据
 * @returns 更新后的所有数据
 */
export function simulateRealTimeUpdate(currentData: { headerData: typeof headerData; storeData: typeof storeData; roomStatus: typeof roomStatus }) {
  return {
    ...currentData,
    headerData: {
      ...currentData.headerData,
      todayRevenue: parseFloat((
        currentData.headerData.todayRevenue * 
        (1 + (Math.random() - 0.5) * 0.01)
      ).toFixed(2))
    },
    storeData: simulateRevenueUpdate(currentData.storeData),
    roomStatus: simulateRoomStatusUpdate(currentData.roomStatus)
  };
}

// ==================== 辅助函数 ====================

/**
 * 格式化金额
 * @param value - 金额值
 * @param unit - 单位
 * @returns 格式化后的字符串
 */
export function formatCurrency(value: number, unit = '万'): string {
  return `${value}${unit}`;
}

/**
 * 格式化百分比
 * @param value - 百分比值
 * @param showSign - 是否显示正负号
 * @returns 格式化后的字符串
 */
export function formatPercentage(value: number, showSign = false): string {
  if (showSign && value > 0) {
    return `+${value}%`;
  }
  return `${value}%`;
}

/**
 * 根据门店名称获取门店数据
 * @param storeName - 门店名称
 * @returns 门店数据
 */
export function getStoreByName(storeName: string): typeof storeData[0] | null {
  return storeData.find(store => store.storeName === storeName) || null;
}

/**
 * 根据排名获取门店数据
 * @param rank - 排名
 * @returns 门店数据
 */
export function getStoreByRank(rank: number): typeof storeData[0] | null {
  return storeData.find(store => store.rank === rank) || null;
}

/**
 * 计算集群汇总数据
 * @returns {Object} - 汇总数据
 */
export function calculateClusterSummary() {
  const totalRevenue = storeData.reduce((sum, store) => sum + store.revenue, 0);
  const avgOccupancy = storeData.reduce((sum, store) => sum + store.occupancy, 0) / storeData.length;
  const avgRevPAR = storeData.reduce((sum, store) => sum + store.revPAR, 0) / storeData.length;
  const avgGOPRate = storeData.reduce((sum, store) => sum + store.gopRate, 0) / storeData.length;
  
  return {
    totalRevenue: parseFloat(totalRevenue.toFixed(2)),
    avgOccupancy: parseFloat(avgOccupancy.toFixed(1)),
    avgRevPAR: parseFloat(avgRevPAR.toFixed(0)),
    avgGOPRate: parseFloat(avgGOPRate.toFixed(1)),
    totalRooms: storeData.reduce((sum, store) => sum + store.roomCount, 0)
  };
}

// ==================== 默认导出 ====================
export default {
  headerData,
  storeData,
  clusterAverage,
  channelData,
  memberData,
  memberConsumptionByStore,
  memberTrendData,
  revenueStructure,
  storeBusinessTypes,
  supplyChain,
  roomStatus,
  storeDailyData,
  serviceQuality,
  businessConversion,
  energyEfficiency,
  prediction,
  warningData,
  updateRules,
  simulateRevenueUpdate,
  simulateOccupancyUpdate,
  simulateRoomStatusUpdate,
  simulateRealTimeUpdate,
  formatCurrency,
  formatPercentage,
  getStoreByName,
  getStoreByRank,
  calculateClusterSummary
};
