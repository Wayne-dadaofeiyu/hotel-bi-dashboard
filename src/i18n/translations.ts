/**
 * 酒店集团BI大屏 - 多语言配置文件
 * 支持中英文双语切换
 */

export type Language = 'zh' | 'en';

// ==================== 双语标签类型 ====================
export interface BilingualLabel {
  zh: string;
  en: string;
}

// ==================== 核心指标标签 ====================
export const headerLabels = {
  todayRevenue: { zh: '今日总营收', en: 'Today\'s Total Revenue' },
  yoyGrowth: { zh: '同比', en: 'YoY' },
  momGrowth: { zh: '环比', en: 'QoQ' },
  monthlyRevenue: { zh: '本月累计营收', en: 'Month-to-Date Revenue' },
  annualTargetRate: { zh: '年度目标完成率', en: 'Annual Target Achievement Rate' },
  overallOccupancy: { zh: '综合入住率', en: 'Overall Occupancy Rate' },
  clusterADR: { zh: '集群均价ADR', en: 'Cluster ADR' },
  revPAR: { zh: 'RevPAR', en: 'RevPAR' },
  gopMargin: { zh: '集团GOP毛利率', en: 'Group GOP Margin' },
};

// ==================== 门店业绩标签 ====================
export const storeLabels = {
  revenue: { zh: '营收', en: 'Revenue' },
  occupancy: { zh: '入住率', en: 'Occupancy Rate' },
  gopRate: { zh: 'GOP率', en: 'GOP Margin' },
  roomCount: { zh: '间数', en: 'Room Count' },
  rank: { zh: '排名', en: 'Rank' },
  trend: { zh: '趋势', en: 'Trend' },
  adr: { zh: 'ADR', en: 'ADR' },
};

// ==================== 门店名称（双语） ====================
export const storeNames: Record<string, BilingualLabel> = {
  '喜来登店': { zh: '喜来登店', en: 'Sheraton Hotel' },
  '机场店': { zh: '机场店', en: 'Airport Hotel' },
  '人民路店': { zh: '人民路店', en: 'Renmin Road Hotel' },
  '杨家坪店': { zh: '杨家坪店', en: 'Yangjiaping Hotel' },
  '万科里店': { zh: '万科里店', en: 'Vanke Center Hotel' },
  '国汇店': { zh: '国汇店', en: 'Guohui Hotel' },
};

// ==================== 渠道标签 ====================
export const channelLabels = {
  protocol: { zh: '协议单位', en: 'Corporate Accounts' },
  bigClient: { zh: '大客户/协议单位', en: 'Corporate Accounts' },
  ota: { zh: 'OTA平台', en: 'OTA Platform' },
  otaPlatform: { zh: 'OTA平台', en: 'OTA Platform' },
  tmc: { zh: 'TMC商旅', en: 'TMC Business Travel' },
  tmcBusiness: { zh: 'TMC商旅', en: 'TMC Business Travel' },
  miniapp: { zh: '微信小程序', en: 'WeChat Mini App' },
  wechatMiniapp: { zh: '微信小程序', en: 'WeChat Mini App' },
  newMedia: { zh: '新媒体', en: 'New Media' },
  walkin: { zh: '散客', en: 'Walk-in' },
  other: { zh: '其他', en: 'Other' },
  channelDistribution: { zh: '渠道分布', en: 'Channel Distribution' },
  guestSource: { zh: '客源渠道', en: 'Guest Channels' },
};

// ==================== 会员标签 ====================
export const memberLabels = {
  totalMembers: { zh: '会员总规模', en: 'Total Members' },
  memberFlywheel: { zh: '会员飞轮', en: 'Member Flywheel' },
  monthlyNew: { zh: '本月新增', en: 'New This Month' },
  newThisMonth: { zh: '本月新增', en: 'New This Month' },
  crossStoreRepurchase: { zh: '跨店复购率', en: 'Cross-Store Repurchase' },
  memberConsumptionRatio: { zh: '会员消费占比', en: 'Member Consumption Ratio' },
  highValueRatio: { zh: '高价值会员占比', en: 'High-Value Member Ratio' },
  highValueMembers: { zh: '高价值会员', en: 'High-Value Members' },
  memberTotal: { zh: '总会员数', en: 'Total Members' },
  repurchaseRate: { zh: '跨店复购', en: 'Repurchase Rate' },
  memberTrend: { zh: '会员增长趋势', en: 'Member Growth Trend' },
  memberConsumptionByStore: { zh: '门店会员消费情况', en: 'Member Consumption by Store' },
};

// ==================== 营收结构标签 ====================
export const revenueStructureLabels = {
  room: { zh: '客房', en: 'Rooms' },
  breakfast: { zh: '早餐', en: 'Breakfast' },
  western: { zh: '西餐', en: 'Western Restaurant' },
  spa: { zh: '水疗', en: 'SPA' },
  meeting: { zh: '会议', en: 'Meeting' },
  longTerm: { zh: '长租', en: 'Long-term Stay' },
  shortTerm: { zh: '短租', en: 'Short-term Stay' },
};

// ==================== 房态标签 ====================
export const roomStatusLabels = {
  available: { zh: '可售房', en: 'Available' },
  occupied: { zh: '在住房', en: 'Occupied' },
  longTerm: { zh: '长租', en: 'Long-term' },
  shortTerm: { zh: '短租', en: 'Short-term' },
  dirty: { zh: '脏房', en: 'Dirty' },
  arriving: { zh: '预抵', en: 'Arriving' },
  departing: { zh: '预离', en: 'Departing' },
  totalRooms: { zh: '总房量', en: 'Total Rooms' },
  roomStatusMonitor: { zh: '实时房态监控', en: 'Real-time Room Status' },
  roomStatusType: { zh: '房态类型', en: 'Room Status' },
  quantity: { zh: '数量', en: 'Quantity' },
  percentage: { zh: '占比', en: 'Percentage' },
  roomsUnit: { zh: '间', en: 'rooms' },
  groupUnit: { zh: '组', en: 'groups' },
};

// ==================== 服务质量标签 ====================
export const serviceQualityLabels = {
  serviceQualityBoard: { zh: '服务质量看板', en: 'Service Quality Board' },
  nps: { zh: 'NPS评分', en: 'NPS Score' },
  positiveRate: { zh: '好评率', en: 'Positive Rate' },
  negativeRate: { zh: '差评率', en: 'Negative Rate' },
  responseTime: { zh: '响应时长', en: 'Response Time' },
  completionRate: { zh: '工单完成率', en: 'Completion Rate' },
  cleanliness: { zh: '清洁度', en: 'Cleanliness' },
  serviceAttitude: { zh: '服务态度', en: 'Service Attitude' },
  checkInEfficiency: { zh: '入住效率', en: 'Check-in Efficiency' },
  problemSolving: { zh: '问题解决', en: 'Problem Solving' },
  overallSatisfaction: { zh: '整体满意度', en: 'Overall Satisfaction' },
  checkInService: { zh: '入住办理', en: 'Check-in Service' },
  roomCleaning: { zh: '客房清洁', en: 'Room Cleaning' },
  frontDeskService: { zh: '前台服务', en: 'Front Desk' },
  conciergeService: { zh: '礼宾服务', en: 'Concierge' },
  diningService: { zh: '餐饮服务', en: 'Dining Service' },
  fitnessFacility: { zh: '健身设施', en: 'Fitness Facility' },
  minutes: { zh: '分钟', en: 'min' },
};

// ==================== 能耗人效标签 ====================
export const energyLabels = {
  dailyEnergyCost: { zh: '日均能耗', en: 'Daily Energy Cost' },
  energyPerRoom: { zh: '单房能耗', en: 'Energy Per Room' },
  laborCostRatio: { zh: '人效', en: 'Labor Efficiency' },
};

// ==================== 供应链标签 ====================
export const supplyChainLabels = {
  linenLossRate: { zh: '布草损耗率', en: 'Linen Loss Rate' },
  energyCost: { zh: '能耗成本', en: 'Energy Cost' },
  foodProcurement: { zh: '食材采购', en: 'Food Procurement' },
  inventoryTurnover: { zh: '库存周转', en: 'Inventory Turnover' },
};

// ==================== 业态转化标签 ====================
export const conversionLabels = {
  roomToBreakfast: { zh: '客房→早餐', en: 'Room→Breakfast' },
  roomToWestern: { zh: '客房→西餐', en: 'Room→Restaurant' },
  roomToSpa: { zh: '客房→水疗', en: 'Room→SPA' },
  roomToMeeting: { zh: '客房→会议', en: 'Room→Meeting' },
};

// ==================== 预测标签 ====================
export const predictionLabels = {
  aiPrediction: { zh: 'AI经营预测', en: 'AI Prediction' },
  future30Days: { zh: '未来30天入住率预测', en: '30-Day Occupancy Forecast' },
  day30Average: { zh: '30天平均', en: '30-Day Avg' },
  weekendOccupancy: { zh: '周末入住率', en: 'Weekend' },
  weekdayOccupancy: { zh: '工作日入住率', en: 'Weekday' },
  weekend: { zh: '周末', en: 'Weekend' },
  weekday: { zh: '工作日', en: 'Weekday' },
  revenuePrediction: { zh: '收益预测', en: 'Revenue Prediction' },
  revenueQoQ: { zh: '营收环比', en: 'Revenue QoQ' },
  priceAdjustment: { zh: '价格调整建议', en: 'Price Adjustment' },
  predictedOccupancy: { zh: '预计入住率', en: 'Predicted Occupancy' },
  storeType: { zh: '门店类型', en: 'Store Type' },
  future30DayForecast: { zh: '未来30天预测', en: '30-Day Forecast' },
  clusterAverage: { zh: '集群平均', en: 'Cluster Avg' },
  currentStore: { zh: '当前门店', en: 'Current Store' },
};

// ==================== 预警标签 ====================
export const warningLabels = {
  realTimeWarning: { zh: '实时异常预警', en: 'Real-time Alerts' },
  lowOccupancy: { zh: '低入住时段', en: 'Low Occupancy Period' },
  lowOccupancyWarning: { zh: '低入住时段预警', en: 'Low Occupancy Alert' },
  energyAnomaly: { zh: '能耗异常', en: 'Energy Anomaly' },
  complaintTimeout: { zh: '客诉超时', en: 'Complaint Timeout' },
  inventoryWarning: { zh: '库存预警', en: 'Inventory Warning' },
  normal: { zh: '正常', en: 'Normal' },
  normalRange: { zh: '正常区间', en: 'Normal Range' },
  suggestion: { zh: '建议', en: 'Suggestion' },
  noSuggestion: { zh: '暂无建议', en: 'No Suggestion' },
};

// ==================== 时间/日期相关 ====================
export const timeLabels = {
  weekdays: {
    zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  },
  months: {
    zh: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  },
  dataDate: { zh: '数据日期', en: 'Data Date' },
  liveData: { zh: '实时数据', en: 'Live Data' },
  historicalData: { zh: '历史数据', en: 'Historical Data' },
  backToToday: { zh: '回到今日', en: 'Back to Today' },
};

// ==================== 页面标题 ====================
export const pageTitles = {
  mainTitle: { zh: '酒店智慧经营BI大屏', en: 'Hotel BI Dashboard' },
  subTitle: { zh: '集团全域管控 · 单店精益运营', en: 'Group Management · Store Operations' },
};

// ==================== 面板标题 ====================
export const panelTitles = {
  groupManagement: { zh: '集团管控', en: 'Group Management' },
  coreIndicators: { zh: '核心指标', en: 'Core Indicators' },
  storeOperations: { zh: '单店执行', en: 'Store Operations' },
  revenueTrend: { zh: '营收趋势', en: 'Revenue Trend' },
  occupancyTrend: { zh: '入住率趋势', en: 'Occupancy Trend' },
  roomTypeDistribution: { zh: '房型分布', en: 'Room Type Distribution' },
  guestSourceAnalysis: { zh: '客源分析', en: 'Guest Source Analysis' },
  kpiBoard: { zh: '核心KPI指标板', en: 'KPI Dashboard' },
  storeRanking: { zh: '6店业绩排名', en: '6-Store Ranking' },
  clickToSwitch: { zh: '点击切换门店', en: 'Click to switch' },
  realTimeStatus: { zh: '实时运营状态', en: 'Real-time Status' },
  monthlyPerformance: { zh: '月度综合表现', en: 'Monthly Performance' },
  storeDetail: { zh: '门店详情', en: 'Store Details' },
  serviceQuality: { zh: '服务质量', en: 'Service Quality' },
  staffPerformance: { zh: '部门绩效', en: 'Staff Performance' },
  dailyOperations: { zh: '今日运营任务', en: 'Today\'s Operations' },
  memberAnalysis: { zh: '会员分析', en: 'Member Analysis' },
  revenueStructure: { zh: '营收结构', en: 'Revenue Structure' },
  supplyChain: { zh: '供应链', en: 'Supply Chain' },
  businessConversion: { zh: '业态转化', en: 'Business Conversion' },
  energyEfficiency: { zh: '能耗人效', en: 'Energy & Efficiency' },
  aiPrediction: { zh: 'AI预测', en: 'AI Prediction' },
  roomStatus: { zh: '房态监控', en: 'Room Status Monitor' },
  sixStoreMatrix: { zh: '6店业绩矩阵', en: '6-Store Performance Matrix' },
  channelDistribution: { zh: '全渠道客源分布', en: 'Channel Distribution' },
  // 均值标签
  avgRevenue: { zh: '营收均值', en: 'Avg Revenue' },
  avgOccupancy: { zh: '入住率均值', en: 'Avg Occupancy' },
  avgRevPAR: { zh: 'RevPAR均值', en: 'Avg RevPAR' },
  avgGOP: { zh: 'GOP率均值', en: 'Avg GOP' },
};

// ==================== 单位标签 ====================
export const unitLabels = {
  yuan: { zh: '元', en: 'USD' },
  wanYuan: { zh: '万元', en: 'USD' },
  wan: { zh: '万', en: 'K' },
  percent: { zh: '%', en: '%' },
  rooms: { zh: '间', en: 'rooms' },
  roomsShort: { zh: '间房', en: ' rooms' },
  hours: { zh: '小时', en: 'hours' },
  minutes: { zh: '分钟', en: 'min' },
  days: { zh: '天', en: 'days' },
  people: { zh: '人', en: 'people' },
  thousandPeople: { zh: '万人', en: 'K people' },
};

// ==================== 状态标签 ====================
export const statusLabels = {
  pending: { zh: '待处理', en: 'Pending' },
  processing: { zh: '进行中', en: 'Processing' },
  completed: { zh: '已完成', en: 'Completed' },
  normal: { zh: '正常', en: 'Normal' },
  warning: { zh: '预警', en: 'Warning' },
  error: { zh: '异常', en: 'Error' },
  high: { zh: '高', en: 'High' },
  medium: { zh: '中', en: 'Medium' },
  low: { zh: '低', en: 'Low' },
};

// ==================== 实时运营状态 ====================
export const realTimeLabels = {
  currentGuests: { zh: '当前住客', en: 'Current Guests' },
  todayCheckIns: { zh: '今日入住', en: 'Today Check-ins' },
  todayCheckOuts: { zh: '今日退房', en: 'Today Check-outs' },
  pendingCleanings: { zh: '待清扫', en: 'Pending Cleaning' },
  maintenanceRooms: { zh: '维修房', en: 'Maintenance Rooms' },
  availableRooms: { zh: '可售房', en: 'Available Rooms' },
};

// ==================== 核心指标卡片 ====================
export const kpiCardLabels = {
  todayRevenue: { zh: '今日总收入', en: 'Today\'s Revenue' },
  monthlyRevenue: { zh: '本月累计收入', en: 'Month-to-Date Revenue' },
  overallOccupancy: { zh: '整体入住率', en: 'Overall Occupancy' },
  clusterADR: { zh: '集群平均房价', en: 'Cluster ADR' },
  revPAR: { zh: '每间可售房收入', en: 'RevPAR' },
  gopMargin: { zh: '集团GOP利润率', en: 'Group GOP Margin' },
  yoyGrowth: { zh: '同比增长', en: 'YoY Growth' },
  annualTarget: { zh: '年度目标完成率', en: 'Annual Target' },
  selectStore: { zh: '选择门店查看详情', en: 'Select Store for Details' },
};

// ==================== 图表类型 ====================
export const chartTypeLabels = {
  barChart: { zh: '柱状图', en: 'Bar Chart' },
  lineChart: { zh: '折线图', en: 'Line Chart' },
  donutChart: { zh: '环形图', en: 'Donut Chart' },
  gaugeChart: { zh: '仪表盘', en: 'Gauge Chart' },
  progressBar: { zh: '进度条', en: 'Progress Bar' },
  pieChart: { zh: '饼图', en: 'Pie Chart' },
  radarChart: { zh: '雷达图', en: 'Radar Chart' },
};

// ==================== 操作/状态标签 ====================
export const actionLabels = {
  viewDetails: { zh: '查看详情', en: 'View Details' },
  switchStore: { zh: '切换门店', en: 'Switch Store' },
  refresh: { zh: '刷新', en: 'Refresh' },
  expanded: { zh: '已展开', en: 'Expanded' },
  collapsed: { zh: '已折叠', en: 'Collapsed' },
  target: { zh: '目标', en: 'Target' },
  actual: { zh: '实际', en: 'Actual' },
  gap: { zh: '差距', en: 'Gap' },
};

// ==================== 趋势指示 ====================
export const trendLabels = {
  up: { zh: '上升', en: '↑' },
  down: { zh: '下降', en: '↓' },
  stable: { zh: '持平', en: '→' },
};

// ==================== 辅助函数 ====================

/**
 * 获取双语标签的当前语言文本
 */
export function getText(label: BilingualLabel, lang: Language): string {
  return label[lang] || label.zh;
}

/**
 * 格式化金额（根据语言环境）
 * @param value 金额数值（万元单位）
 * @param lang 语言
 */
export function formatRevenue(value: number, lang: Language): string {
  if (lang === 'zh') {
    // 中文：保留1位小数，单位万元
    return `${value.toFixed(1)}万元`;
  } else {
    // 英文：直接换单位，数值不变（数值×10000，显示为美元）
    // 例如：14.5万元 → $145,000 USD（不是汇率换算，是档次映射）
    const fullValue = Math.round(value * 10000);
    return `$${fullValue.toLocaleString('en-US')} USD`;
  }
}

/**
 * 格式化百分比
 * @param value 百分比数值
 * @param lang 语言
 */
export function formatPercent(value: number, lang: Language): string {
  return `${value.toFixed(1)}%`;
}

/**
 * 格式化日期
 * @param date 日期对象
 * @param lang 语言
 */
export function formatDate(date: Date, lang: Language): string {
  if (lang === 'zh') {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekday = timeLabels.weekdays.zh[date.getDay()];
    return `${year}年${month}月${day}日 ${weekday}`;
  } else {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const weekday = timeLabels.weekdays.en[date.getDay()];
    return `${year}-${month}-${day} ${weekday}`;
  }
}

/**
 * 格式化时间
 * @param date 时间对象
 * @param lang 语言
 */
export function formatTime(date: Date, lang: Language): string {
  if (lang === 'zh') {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  } else {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }
}

/**
 * 格式化短日期（用于图表X轴）
 * @param date 日期对象
 * @param lang 语言
 */
export function formatShortDate(date: Date, lang: Language): string {
  if (lang === 'zh') {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  } else {
    const month = timeLabels.months.en[date.getMonth()];
    return `${month} ${date.getDate()}`;
  }
}

/**
 * 获取门店名称的双语文本
 * @param storeName 门店中文名称
 * @param lang 语言
 */
export function getStoreName(storeName: string, lang: Language): string {
  const label = storeNames[storeName];
  if (label) {
    return label[lang] || label.zh;
  }
  return storeName;
}

// ==================== 默认导出 ====================
export const translations = {
  header: headerLabels,
  store: storeLabels,
  channel: channelLabels,
  member: memberLabels,
  revenueStructure: revenueStructureLabels,
  roomStatus: roomStatusLabels,
  serviceQuality: serviceQualityLabels,
  energy: energyLabels,
  supplyChain: supplyChainLabels,
  conversion: conversionLabels,
  prediction: predictionLabels,
  warning: warningLabels,
  time: timeLabels,
  page: pageTitles,
  panel: panelTitles,
  unit: unitLabels,
  chartType: chartTypeLabels,
  action: actionLabels,
  trend: trendLabels,
};

export default translations;