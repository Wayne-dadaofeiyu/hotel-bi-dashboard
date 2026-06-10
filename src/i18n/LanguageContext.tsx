import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { Language, BilingualLabel, getText, translations } from './translations';

// ==================== 翻译键映射 ====================
const translationKeys: Record<string, BilingualLabel> = {
  // 核心指标
  todayRevenue: { zh: '今日总营收', en: 'Today\'s Revenue' },
  todayRevenueShort: { zh: '今日营收', en: 'Today\'s Rev' },
  monthlyRevenue: { zh: '本月累计营收', en: 'MTD Revenue' },
  yoyGrowth: { zh: '同比', en: 'YoY' },
  momGrowth: { zh: '环比', en: 'QoQ' },
  annualTargetRate: { zh: '年度目标完成率', en: 'Annual Target Rate' },
  overallOccupancy: { zh: '综合入住率', en: 'Occupancy Rate' },
  occupancyRate: { zh: '入住率', en: 'Occupancy' },
  clusterADR: { zh: '集群均价ADR', en: 'Cluster ADR' },
  adr: { zh: 'ADR', en: 'ADR' },
  revPAR: { zh: 'RevPAR', en: 'RevPAR' },
  gopMargin: { zh: '集团GOP毛利率', en: 'Group GOP Margin' },
  gopRate: { zh: 'GOP率', en: 'GOP Margin' },
  
  // 门店相关
  revenue: { zh: '营收', en: 'Revenue' },
  roomCount: { zh: '房量', en: 'Room Count' },
  rooms: { zh: '间数', en: 'Rooms' },
  rank: { zh: '排名', en: 'Rank' },
  trend: { zh: '趋势', en: 'Trend' },
  businessType: { zh: '业态', en: 'Business Type' },
  selectStoreDetail: { zh: '选择门店查看详情', en: 'Select Store for Details' },
  channelDistribution: { zh: '客源渠道分布', en: 'Channel Distribution' },
  
  // 门店名称
  storeSheraton: { zh: '喜来登店', en: 'Sheraton Hotel' },
  storeAirport: { zh: '机场店', en: 'Airport Hotel' },
  storeRenmin: { zh: '人民路店', en: 'Renmin Road Hotel' },
  storeYangjiaping: { zh: '杨家坪店', en: 'Yangjiaping Hotel' },
  storeVanke: { zh: '万科里店', en: 'Vanke Center Hotel' },
  storeGuohui: { zh: '国汇店', en: 'Guohui Hotel' },
  
  // 渠道
  protocol: { zh: '协议', en: 'Contract' },
  ota: { zh: 'OTA', en: 'OTA' },
  tmc: { zh: 'TMC', en: 'TMC' },
  miniapp: { zh: '小程序', en: 'Mini App' },
  newMedia: { zh: '新媒体', en: 'New Media' },
  other: { zh: '其他', en: 'Other' },
  
  // 页面标题
  pageTitle: { zh: '酒店智慧经营BI大屏', en: 'Hotel BI Dashboard' },
  pageSubTitle: { zh: '集团全域管控 · 单店精益运营', en: 'Group Management · Store Operations' },
  
  // 面板标题
  revenueTrend: { zh: '营收趋势', en: 'Revenue Trend' },
  occupancyTrend: { zh: '入住率趋势', en: 'Occupancy Trend' },
  roomTypeDistribution: { zh: '房型分布', en: 'Room Type Distribution' },
  guestSourceAnalysis: { zh: '客源分析', en: 'Guest Source Analysis' },
  kpiBoard: { zh: '核心KPI指标板', en: 'KPI Dashboard' },
  storeRanking: { zh: '门店排名', en: 'Store Ranking' },
  realTimeStatus: { zh: '实时运营状态', en: 'Real-time Status' },
  monthlyPerformance: { zh: '月度综合表现', en: 'Monthly Performance' },
  storeDetail: { zh: '门店详情', en: 'Store Details' },
  serviceQuality: { zh: '服务质量', en: 'Service Quality' },
  staffPerformance: { zh: '部门绩效', en: 'Staff Performance' },
  dailyOperations: { zh: '今日运营任务', en: 'Today\'s Operations' },
  roomStatusMonitor: { zh: '房态监控', en: 'Room Status Monitor' },
  aiPrediction: { zh: 'AI预测', en: 'AI Prediction' },
  
  // 房态
  availableRooms: { zh: '可售房', en: 'Available' },
  occupiedRooms: { zh: '在住房', en: 'Occupied' },
  dirtyRooms: { zh: '脏房', en: 'Dirty' },
  expectedArrivals: { zh: '预抵', en: 'Arrivals' },
  expectedDepartures: { zh: '预离', en: 'Departures' },
  longTerm: { zh: '长租', en: 'Long-term' },
  shortTerm: { zh: '短租', en: 'Short-term' },
  totalRooms: { zh: '总房量', en: 'Total Rooms' },
  
  // 会员
  totalMembers: { zh: '会员总规模', en: 'Total Members' },
  newMembers: { zh: '本月新增', en: 'New This Month' },
  repurchaseRate: { zh: '跨店复购率', en: 'Repurchase Rate' },
  memberConsumptionRatio: { zh: '会员消费占比', en: 'Member Consumption' },
  highValueRatio: { zh: '高价值会员占比', en: 'High-Value Ratio' },
  
  // 服务质量
  npsScore: { zh: 'NPS评分', en: 'NPS Score' },
  positiveRate: { zh: '好评率', en: 'Positive Rate' },
  negativeRate: { zh: '差评率', en: 'Negative Rate' },
  responseTime: { zh: '响应时长', en: 'Response Time' },
  completionRate: { zh: '工单完成率', en: 'Completion Rate' },
  cleanliness: { zh: '清洁度', en: 'Cleanliness' },
  serviceAttitude: { zh: '服务态度', en: 'Service Attitude' },
  checkInEfficiency: { zh: '入住效率', en: 'Check-in Efficiency' },
  problemSolving: { zh: '问题解决', en: 'Problem Solving' },
  overallSatisfaction: { zh: '整体满意度', en: 'Overall Satisfaction' },
  
  // 预测
  future30Days: { zh: '未来30天入住率预测', en: '30-Day Forecast' },
  weekendOccupancy: { zh: '周末入住率', en: 'Weekend Occupancy' },
  weekdayOccupancy: { zh: '工作日入住率', en: 'Weekday Occupancy' },
  revenuePrediction: { zh: '收益预测', en: 'Revenue Prediction' },
  priceAdjustment: { zh: '价格调整建议', en: 'Price Adjustment' },
  
  // 营收结构
  roomRevenue: { zh: '客房', en: 'Rooms' },
  breakfastRevenue: { zh: '早餐', en: 'Breakfast' },
  westernRestaurant: { zh: '西餐', en: 'Restaurant' },
  spaRevenue: { zh: '水疗', en: 'SPA' },
  meetingRevenue: { zh: '会议', en: 'Meeting' },
  
  // 能耗人效
  dailyEnergyCost: { zh: '日均能耗', en: 'Daily Energy' },
  energyPerRoom: { zh: '单房能耗', en: 'Energy/Room' },
  laborEfficiency: { zh: '人效', en: 'Labor Efficiency' },
  
  // 供应链
  linenLossRate: { zh: '布草损耗率', en: 'Linen Loss Rate' },
  energyCost: { zh: '能耗成本', en: 'Energy Cost' },
  foodProcurement: { zh: '食材采购', en: 'Food Procurement' },
  inventoryTurnover: { zh: '库存周转', en: 'Inventory Turnover' },
  
  // 新增：业绩矩阵、会员飞轮、营收结构、供应链
  storePerformanceMatrix: { zh: '6店业绩矩阵', en: '6-Store Performance Matrix' },
  memberFlywheel: { zh: '全域会员飞轮', en: 'Member Flywheel' },
  revenueStructure: { zh: '全业态营收结构', en: 'Revenue Structure' },
  supplyChainControl: { zh: '共享供应链管控', en: 'Supply Chain Control' },
  linenWearRate: { zh: '布草损耗率', en: 'Linen Wear Rate' },
  monthlyEnergyCost: { zh: '单店月均能耗', en: 'Monthly Energy Cost' },
  foodProcurementYoY: { zh: '食材采购同比', en: 'Food Procurement YoY' },
  businessRevenue: { zh: '业态营收', en: 'Business Revenue' },
  roomBreakdown: { zh: '客房细分', en: 'Room Breakdown' },
  businessDifference: { zh: '业态差异', en: 'Business Difference' },
  
  // 会员相关
  totalMembers: { zh: '会员总规模', en: 'Total Members' },
  monthlyNewMembers: { zh: '本月新增', en: 'New This Month' },
  crossStoreRepurchase: { zh: '跨店复购率', en: 'Cross-Store Repurchase' },
  memberConsumptionRatio: { zh: '会员消费占比', en: 'Member Consumption Ratio' },
  highValueMembers: { zh: '高价值会员', en: 'High-Value Members' },
  memberTrend: { zh: '会员增长趋势', en: 'Member Trend' },
  memberConsumptionByStore: { zh: '6店会员消费占比', en: 'Member Consumption by Store' },
  
  // 房量
  roomCount: { zh: '房量', en: 'Room Count' },
  
  // 预警
  'warning.realTimeWarning': { zh: '实时异常预警', en: 'Real-time Alerts' },
  'warning.lowOccupancy': { zh: '低入住时段预警', en: 'Low Occupancy Alert' },
  'warning.energyAnomaly': { zh: '能耗异常', en: 'Energy Anomaly' },
  'warning.complaintTimeout': { zh: '客诉超时', en: 'Complaint Timeout' },
  'warning.inventoryWarning': { zh: '库存预警', en: 'Inventory Warning' },
  lowOccupancy: { zh: '低入住时段', en: 'Low Occupancy' },
  energyAnomaly: { zh: '能耗异常', en: 'Energy Anomaly' },
  complaintTimeout: { zh: '客诉超时', en: 'Complaint Timeout' },
  inventoryWarning: { zh: '库存预警', en: 'Inventory Warning' },
  
  // AI预测
  'ai.title': { zh: 'AI经营预测', en: 'AI Business Prediction' },
  'ai.avg30': { zh: '30天平均', en: '30-Day Avg' },
  'ai.weekend': { zh: '周末', en: 'Weekend' },
  'ai.weekday': { zh: '工作日', en: 'Weekday' },
  'ai.revenueGrowth': { zh: '营收环比', en: 'Revenue MoM' },
  'ai.clusterAvg': { zh: '集群平均', en: 'Cluster Avg' },
  'ai.currentStore': { zh: '当前门店', en: 'Current Store' },
  
  // 时间
  weekdays: { zh: '工作日', en: 'Weekdays' },
  weekends: { zh: '周末', en: 'Weekends' },
  january: { zh: '1月', en: 'Jan' },
  february: { zh: '2月', en: 'Feb' },
  march: { zh: '3月', en: 'Mar' },
  april: { zh: '4月', en: 'Apr' },
  may: { zh: '5月', en: 'May' },
  june: { zh: '6月', en: 'Jun' },
  july: { zh: '7月', en: 'Jul' },
  august: { zh: '8月', en: 'Aug' },
  september: { zh: '9月', en: 'Sep' },
  october: { zh: '10月', en: 'Oct' },
  november: { zh: '11月', en: 'Nov' },
  december: { zh: '12月', en: 'Dec' },
  
  // 操作
  viewDetails: { zh: '查看详情', en: 'View Details' },
  switchStore: { zh: '切换门店', en: 'Switch Store' },
  refresh: { zh: '刷新', en: 'Refresh' },
  languageSwitch: { zh: '切换语言', en: 'Language' },
  
  // 单位
  unitYuan: { zh: '元', en: 'CNY' },
  unitWan: { zh: '万', en: 'K' },
  unitRooms: { zh: '间', en: 'rooms' },
  unitHours: { zh: '小时', en: 'hrs' },
  unitMinutes: { zh: '分钟', en: 'min' },
  unitDays: { zh: '天', en: 'days' },
  
  // 其他
  target: { zh: '目标', en: 'Target' },
  actual: { zh: '实际', en: 'Actual' },
  gap: { zh: '差距', en: 'Gap' },
  up: { zh: '上升', en: '↑' },
  down: { zh: '下降', en: '↓' },
  stable: { zh: '持平', en: '→' },
  dataDate: { zh: '数据日期', en: 'Data Date' },
  liveData: { zh: '实时数据', en: 'Live Data' },
  historicalData: { zh: '历史数据', en: 'Historical' },
  backToToday: { zh: '回到今日', en: 'Back to Today' },
};

// ==================== 语言上下文类型 ====================
interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string | BilingualLabel) => string;
  toggleLanguage: () => void;
  isZh: boolean;
  isEn: boolean;
}

// ==================== 创建上下文 ====================
const LanguageContext = createContext<LanguageContextValue | null>(null);

// ==================== 语言 Provider ====================
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 从 localStorage 读取语言设置，默认英文
  const [language, setLanguageState] = useState<Language>(() => {
    // 检查localStorage是否可用（服务端渲染时不可用）
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return 'en';
    }
    const saved = localStorage.getItem('hotel-bi-language');
    return (saved === 'zh' ? 'zh' : 'en') as Language;
  });

  // 设置语言并保存到 localStorage
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('hotel-bi-language', lang);
    // 更新 HTML lang 属性
    document.documentElement.lang = lang;
  }, []);

  // 切换语言
  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  }, [language, setLanguage]);

  // 获取当前语言的文本（支持字符串键或BilingualLabel对象）
  const t = useCallback((key: string | BilingualLabel): string => {
    if (typeof key === 'object' && 'zh' in key && 'en' in key) {
      return getText(key, language);
    }
    // 字符串键查找
    const label = translationKeys[key as string];
    if (label) {
      return label[language] || label.zh;
    }
    // 未找到则返回键本身
    return key as string;
  }, [language]);

  // 快捷判断
  const isZh = language === 'zh';
  const isEn = language === 'en';

  // 初始化时设置 HTML lang 属性
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t,
    toggleLanguage,
    isZh,
    isEn,
  }), [language, setLanguage, t, toggleLanguage, isZh, isEn]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// ==================== 自定义 Hook ====================
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// ==================== 导出上下文 ====================
export default LanguageContext;