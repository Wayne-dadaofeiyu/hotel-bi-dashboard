/**
 * 酒店集团BI可视化平台 - 数据类型定义
 */

// ==================== 多语言支持 ====================
import { BilingualLabel, Language } from '../i18n/translations';

// ==================== 双语字段包装类型 ====================
export interface BilingualField {
  zh: string;
  en: string;
}

// ==================== 核心指标数据类型（双语版） ====================
export interface HeaderData {
  todayRevenue: number;           // 今日总营收（万元）
  yoyGrowth: number;              // 同比增长（%）
  momGrowth: number;              // 环比增长（%）
  monthlyRevenue: number;         // 本月累计营收（万元）
  annualTargetRate: number;       // 年度目标完成率（%）
  overallOccupancy: number;       // 综合入住率（%）
  clusterADR: number;             // 集群均价ADR（元）
  revPAR: number;                 // RevPAR（元）
  gopMargin: number;              // 集团GOP毛利率（%）
  daysPassed?: number;            // 已过天数
  annualRevenue?: number;         // 年度累计营收（万元）
}

// ==================== 门店业绩数据类型 ====================
export interface StoreData {
  storeName: string;
  storeCode: string;
  roomCount: number;
  revenue: number;
  occupancy: number;
  revPAR: number;
  gopRate: number;
  rank: number;
  trend: 'up' | 'down' | 'stable';
}

// ==================== 集群均值类型 ====================
export interface ClusterAverage {
  avgRevenue: number;
  avgOccupancy: number;
  avgRevPAR: number;
  avgGOPRate: number;
}

// ==================== 客源渠道数据类型 ====================
export interface ChannelData {
  channelName: string;
  percentage: number;
  color?: string;
}

// ==================== 会员数据类型 ====================
export interface MemberData {
  totalMembers: number;           // 会员总规模（万人）
  monthlyNewMembers: number;      // 本月新增（万人）
  crossStoreRepurchase: number;   // 跨店复购率（%）
  memberConsumptionRatio: number; // 会员消费占比（%）
  highValueRatio: number;         // 高价值会员占比（%）
}

export interface MemberConsumptionByStore {
  storeName: string;
  percentage: number;
}

export interface MemberTrendItem {
  date: string;
  totalMembers: number;
  dailyNew: number;
}

// ==================== 营收结构数据类型 ====================
export interface RevenueStructureItem {
  name: string;
  value: number;
  color?: string;
  parent?: string;
}

export interface RevenueStructure {
  outer: RevenueStructureItem[];
  inner: RevenueStructureItem[];
}

export interface StoreBusinessTypes {
  storeName: string;
  businessTypes: string[];
  completeness: '齐全' | '部分' | '基础';
}

// ==================== 供应链数据类型 ====================
export interface LinenLossRateItem {
  storeName: string;
  linenLossRate: number;
}

export interface EnergyCostItem {
  storeName: string;
  energyCost: number;
}

export interface SupplyChain {
  linenLossRate: {
    data: LinenLossRateItem[];
    average: number;
    yoyChange: number;
  };
  energyCost: {
    data: EnergyCostItem[];
    average: number;
    yoyChange: number;
  };
  foodProcurementYoy: number;
  inventoryTurnoverDays: number;
}

// ==================== 房态数据类型 ====================
export interface RoomStatusItem {
  storeName: string;
  totalRooms: number;
  available: number;
  occupied: {
    total: number;
    longTerm: number;
    shortTerm: number;
  };
  dirty: number;
  arriving: number;
  departing: number;
}

// ==================== 单店经营数据类型 ====================
export interface ChannelDistribution {
  protocol: number;
  ota: number;
  tmc: number;
  miniapp: number;
  newMedia: number;
  other: number;
}

export interface StoreDailyData {
  storeName: string;
  revenue: number;
  occupancy: number;
  adr: number;
  channelDistribution: ChannelDistribution;
}

// ==================== 服务质量数据类型 ====================
export interface ServiceQualityItem {
  storeName: string;
  nps: number;
  positiveRate: number;
  negativeRate: number;
  responseTime: number;
  completionRate: number;
  rank: number;
}

// ==================== 业态联动转化数据类型 ====================
export interface ConversionRates {
  roomToBreakfast?: number;
  roomToWestern?: number;
  roomToSpa?: number;
  roomToMeeting?: number;
}

export interface BusinessConversionItem {
  storeName: string;
  conversions: ConversionRates;
  totalConversionRevenue: number;
}

// ==================== 能耗人效数据类型 ====================
export interface EnergyEfficiencyItem {
  storeName: string;
  dailyEnergyCost: number;
  energyPerRoom: number;
  laborCostRatio: number;
  efficiencyPerPerson: number;
}

// ==================== AI预测数据类型 ====================
export interface PredictionOverall {
  future30DaysOccupancy: number;
  weekendOccupancy: number;
  weekdayOccupancy: number;
  revenuePredictionGrowth: number;
}

export interface StorePredictionItem {
  storeName: string;
  predictionOccupancy: string | number;
  storeType: string;
}

export interface WeekendPriceAdjustment {
  type: string;
  percentage: number;
  fromPrice: number;
  toPrice: number;
}

export interface WeekdayStrategy {
  stores: string[];
  suggestion: string;
}

export interface FutureOccupancyItem {
  date: string;
  dayOfWeek: string;
  predictedOccupancy: number;
}

export interface Prediction {
  overall: PredictionOverall;
  storePrediction: StorePredictionItem[];
  revenueSuggestions: {
    weekendPriceAdjustment: WeekendPriceAdjustment;
    weekdayStrategies: WeekdayStrategy[];
  };
  future30DaysData: FutureOccupancyItem[];
}

// ==================== 预警数据类型 ====================
export interface WarningItem {
  id: number;
  warningType: string;
  severity: string;
  severityLevel: number;
  timeRange?: string;
  detail: string;
  suggestion: string;
  status: 'warning' | 'normal' | 'error';
  icon: string;
}

// ==================== 更新规则类型 ====================
export interface UpdateRule {
  type: string;
  fluctuation: number;
  rule: string;
  constraint: string;
}

export interface UpdateRules {
  revenue: UpdateRule;
  occupancy: UpdateRule;
  roomStatus: UpdateRule;
}

// ==================== 全部数据类型 ====================
export interface AllData {
  headerData: HeaderData;
  storeData: StoreData[];
  clusterAverage: ClusterAverage;
  channelData: ChannelData[];
  memberData: MemberData;
  memberConsumptionByStore: MemberConsumptionByStore[];
  memberTrendData: MemberTrendItem[];
  revenueStructure: RevenueStructure;
  storeBusinessTypes: StoreBusinessTypes[];
  supplyChain: SupplyChain;
  roomStatus: RoomStatusItem[];
  storeDailyData: StoreDailyData[];
  serviceQuality: ServiceQualityItem[];
  businessConversion: BusinessConversionItem[];
  energyEfficiency: EnergyEfficiencyItem[];
  prediction: Prediction;
  warningData: WarningItem[];
  updateRules: UpdateRules;
}
