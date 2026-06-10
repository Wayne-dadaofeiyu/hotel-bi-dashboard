/**
 * 日期驱动数据生成器
 * 根据当前日期动态计算各项业务指标
 */

// ==================== 基准配置 ====================

// 基准日期：2025年4月1日
export const BASE_DATE = new Date(2025, 3, 1); // 月份从0开始，3表示4月

// 年度目标：5000万元
export const ANNUAL_TARGET = 5000;

// 1-3月已完成营收（万元）- 用于计算年度完成率
// 假设Q1完成约1400万，符合完成率约28%的逻辑
export const Q1_REVENUE = 1400;

// 各门店基础配置（双语支持）
export const STORE_CONFIGS = [
  {
    storeName: "喜来登店",
    storeNameEn: "Sheraton Hotel",
    storeCode: "XLD",
    roomCount: 155,
    // 基础日营收（万元）
    baseDailyRevenue: 3.2,
    // ADR范围
    adrRange: { min: 245, max: 255 },
    // 基础入住率
    baseOccupancy: 88,
    // 周末加成
    weekendBonus: 5,
    // GOP率
    gopRate: 67.6
  },
  {
    storeName: "机场店",
    storeNameEn: "Airport Hotel",
    storeCode: "JC",
    roomCount: 132,
    baseDailyRevenue: 2.6,
    adrRange: { min: 255, max: 265 },
    baseOccupancy: 82,
    weekendBonus: 8, // 商务客周末多
    gopRate: 58.7
  },
  {
    storeName: "人民路店",
    storeNameEn: "Renmin Road Hotel",
    storeCode: "RML",
    roomCount: 125,
    baseDailyRevenue: 2.3,
    adrRange: { min: 215, max: 225 },
    baseOccupancy: 86,
    weekendBonus: 4,
    gopRate: 63.5
  },
  {
    storeName: "杨家坪店",
    storeNameEn: "Yangjiaping Hotel",
    storeCode: "YJP",
    roomCount: 106,
    baseDailyRevenue: 2.0,
    adrRange: { min: 248, max: 258 },
    baseOccupancy: 80,
    weekendBonus: 6,
    gopRate: 61.8
  },
  {
    storeName: "万科里店",
    storeNameEn: "Vanke Center Hotel",
    storeCode: "WKL",
    roomCount: 92,
    baseDailyRevenue: 1.85,
    adrRange: { min: 223, max: 233 },
    baseOccupancy: 85,
    weekendBonus: 5,
    gopRate: 62.4
  },
  {
    storeName: "国汇店",
    storeNameEn: "Guohui Hotel",
    storeCode: "GH",
    roomCount: 80,
    baseDailyRevenue: 1.6,
    adrRange: { min: 218, max: 228 },
    baseOccupancy: 83,
    weekendBonus: 4,
    gopRate: 59.3
  }
];

// ==================== 日期计算工具 ====================

/**
 * 获取两个日期之间的天数差
 */
export function getDaysDiff(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000;
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  return Math.floor(diffTime / oneDay);
}

/**
 * 判断是否为周末
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

/**
 * 获取指定日期所在月份的天数
 */
export function getDaysInMonth(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

/**
 * 获取月份名称
 */
export function getMonthName(month: number): string {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  return months[month];
}

/**
 * 格式化日期为 YYYY-MM-DD
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 格式化日期为 MM月DD日
 */
export function formatDateCN(date: Date): string {
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

// ==================== 随机数生成工具 ====================

/**
 * 生成指定范围内的随机数
 */
function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * 生成指定范围内的随机整数
 */
function randomIntInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 生成带波动的值
 */
function withFluctuation(base: number, percentRange: number): number {
  const fluctuation = (Math.random() - 0.5) * 2 * percentRange / 100 * base;
  return base + fluctuation;
}

// ==================== 核心数据生成函数 ====================

/**
 * 生成指定日期的门店数据
 */
function generateStoreDataForDate(date: Date, storeConfig: typeof STORE_CONFIGS[0]) {
  const weekendFactor = isWeekend(date) ? 1 + storeConfig.weekendBonus / 100 : 1;
  
  // 营收：基础值 × 周末系数 + 随机波动
  const revenue = parseFloat(withFluctuation(storeConfig.baseDailyRevenue * weekendFactor, 8).toFixed(2));
  
  // 入住率：基础值 + 周末加成 + 随机波动
  let occupancy = storeConfig.baseOccupancy;
  if (isWeekend(date)) {
    occupancy += randomInRange(3, 7);
  }
  occupancy = parseFloat(withFluctuation(occupancy, 3).toFixed(1));
  occupancy = Math.min(100, Math.max(70, occupancy));
  
  // ADR：范围内随机
  const adr = randomIntInRange(storeConfig.adrRange.min, storeConfig.adrRange.max);
  
  // RevPAR = ADR × 入住率
  const revPAR = Math.round(adr * occupancy / 100);
  
  return {
    storeName: storeConfig.storeName,
    storeNameEn: storeConfig.storeNameEn,
    storeCode: storeConfig.storeCode,
    roomCount: storeConfig.roomCount,
    revenue,
    occupancy,
    adr,
    revPAR,
    gopRate: parseFloat(withFluctuation(storeConfig.gopRate, 2).toFixed(1))
  };
}

/**
 * 生成指定日期的所有门店数据
 */
export function generateAllStoresDataForDate(date: Date) {
  const storesData = STORE_CONFIGS.map(config => generateStoreDataForDate(date, config));
  
  // 计算排名
  const sorted = [...storesData].sort((a, b) => b.revenue - a.revenue);
  const rankedData = storesData.map(store => {
    const rank = sorted.findIndex(s => s.storeName === store.storeName) + 1;
    const prevStore = storesData.find(s => s.storeName === store.storeName);
    return {
      ...store,
      rank,
      trend: rank <= 2 ? 'up' as const : rank >= 5 ? 'down' as const : 'stable' as const
    };
  });
  
  return rankedData;
}

/**
 * 计算累计数据
 */
export function calculateCumulativeData(currentDate: Date) {
  // 当月1日作为累计计算的起点
  const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);

  // 计算从当月1日到当前日期的天数差
  const daysDiff = getDaysDiff(monthStart, currentDate);

  // 从当月1日到当前日期，计算每日数据并累加
  let totalRevenue = 0;
  const dailyRevenues: number[] = [];
  const storeCumulativeRevenues: Record<string, number> = {};

  // 初始化门店累计
  STORE_CONFIGS.forEach(config => {
    storeCumulativeRevenues[config.storeName] = 0;
  });

  // 累计计算（从当月1日到当前日期）
  for (let i = 0; i <= daysDiff; i++) {
    const iterDate = new Date(monthStart);
    iterDate.setDate(monthStart.getDate() + i);

    const storesData = generateAllStoresDataForDate(iterDate);
    const dayTotal = storesData.reduce((sum, s) => sum + s.revenue, 0);

    totalRevenue += dayTotal;
    dailyRevenues.push(dayTotal);

    storesData.forEach(store => {
      storeCumulativeRevenues[store.storeName] += store.revenue;
    });
  }

  return {
    totalRevenue: parseFloat(totalRevenue.toFixed(2)),
    dailyRevenues,
    storeCumulativeRevenues,
    daysPassed: daysDiff + 1 // 包含当月1日
  };
}

/**
 * 生成核心指标数据（headerData）
 */
export function generateHeaderDataForDate(currentDate: Date) {
  // 防御性检查：确保 currentDate 是有效的 Date 对象
  if (!currentDate || !(currentDate instanceof Date) || isNaN(currentDate.getTime())) {
    console.error('Invalid date provided to generateHeaderDataForDate:', currentDate);
    currentDate = BASE_DATE; // 使用默认日期作为后备
  }

  const cumulative = calculateCumulativeData(currentDate);
  const todayStoresData = generateAllStoresDataForDate(currentDate);

  // 防御性检查：确保 todayStoresData 是非空数组
  if (!todayStoresData || !Array.isArray(todayStoresData) || todayStoresData.length === 0) {
    console.error('Invalid todayStoresData:', todayStoresData);
    return {
      todayRevenue: 0,
      yoyGrowth: 0,
      momGrowth: 0,
      monthlyRevenue: 0,
      annualTargetRate: 0,
      overallOccupancy: 0,
      clusterADR: 0,
      revPAR: 0,
      gopMargin: 0,
      daysPassed: 0,
      annualRevenue: Q1_REVENUE
    };
  }

  // 今日总营收
  const todayRevenue = parseFloat(todayStoresData.reduce((sum, s) => sum + s.revenue, 0).toFixed(2));

  // 本月累计营收（从当月1日到当前日期）
  const monthlyRevenue = cumulative.totalRevenue;

  // 计算年度累计营收
  // 年度累计 = Q1营收 + 之前月份的实际累计 + 当月累计
  const currentMonth = currentDate.getMonth(); // 0=1月, 1=2月, 2=3月, 3=4月
  let annualRevenue = Q1_REVENUE;

  if (currentMonth >= 3) { // 4月或之后
    // 4月累计（实际计算）
    if (currentMonth === 3) {
      // 当前是4月，使用到当前日期的累计
      annualRevenue += monthlyRevenue;
    } else if (currentMonth >= 4) {
      // 当前是5月或之后，计算4月全月的实际累计
      const aprilEnd = new Date(2025, 3, 30); // 4月30日
      const aprilCumulative = calculateCumulativeData(aprilEnd);
      annualRevenue += aprilCumulative.totalRevenue;

      if (currentMonth === 4) {
        // 当前是5月，使用5月到当前日期的累计
        annualRevenue += monthlyRevenue;
      } else if (currentMonth >= 5) {
        // 当前是6月或之后，计算5月全月的实际累计
        const mayEnd = new Date(2025, 4, 31); // 5月31日
        const mayCumulative = calculateCumulativeData(mayEnd);
        annualRevenue += mayCumulative.totalRevenue;

        if (currentMonth === 5) {
          // 当前是6月，使用6月到当前日期的累计
          annualRevenue += monthlyRevenue;
        } else if (currentMonth >= 6) {
          // 当前是7月或之后，计算6月全月的实际累计
          const junEnd = new Date(2025, 5, 30); // 6月30日
          const junCumulative = calculateCumulativeData(junEnd);
          annualRevenue += junCumulative.totalRevenue;

          // 7月及以后使用当月累计
          annualRevenue += monthlyRevenue;
        }
      }
    }
  }

  // 年度目标完成率
  const annualTargetRate = parseFloat(((annualRevenue / ANNUAL_TARGET) * 100).toFixed(1));

  // 先计算总房量（用于后续的加权计算）
  const totalRooms = todayStoresData.reduce((sum, s) => sum + s.roomCount, 0);

  // 综合入住率（按房量加权平均，更真实）
  const occupancySum = todayStoresData.reduce((sum, s) => {
    const occ = Number.isFinite(s.occupancy) ? s.occupancy : 0;
    return sum + occ * s.roomCount;
  }, 0);
  const overallOccupancyRaw = occupancySum / totalRooms;
  const overallOccupancy = parseFloat(overallOccupancyRaw.toFixed(1));

  // 调试日志
  console.log('=== generateHeaderDataForDate 调试 ===');
  console.log('Date:', formatDate(currentDate));
  console.log('occupancySum:', occupancySum);
  console.log('totalRooms:', totalRooms);
  console.log('overallOccupancyRaw:', overallOccupancyRaw);
  console.log('overallOccupancy:', overallOccupancy);
  console.log('门店入住率:', todayStoresData.map(s => ({ name: s.storeName, occ: s.occupancy, rooms: s.roomCount })));

  // 集群ADR（按房量加权）
  const weightedADR = todayStoresData.reduce((sum, s) => {
    const adr = Number.isFinite(s.adr) ? s.adr : 0;
    return sum + adr * s.roomCount;
  }, 0) / totalRooms;
  const clusterADR = Math.round(weightedADR);

  // RevPAR
  const revPAR = Math.round(clusterADR * overallOccupancy / 100);

  // GOP毛利率
  const gopMargin = parseFloat((todayStoresData.reduce((sum, s) => {
    const gop = Number.isFinite(s.gopRate) ? s.gopRate : 0;
    return sum + gop;
  }, 0) / todayStoresData.length).toFixed(1));

  // 同比增长（模拟：去年同期对比）
  const yoyGrowth = parseFloat((10 + randomInRange(-3, 6)).toFixed(1));

  // 环比增长（模拟：上月同期对比）
  const momGrowth = parseFloat((3 + randomInRange(-2, 4)).toFixed(1));

  return {
    todayRevenue,
    yoyGrowth,
    momGrowth,
    monthlyRevenue,
    annualTargetRate,
    overallOccupancy,
    clusterADR,
    revPAR,
    gopMargin,
    daysPassed: cumulative.daysPassed,
    annualRevenue // 新增：年度累计营收
  };
}

/**
 * 生成房态数据（与入住率一致）
 */
export function generateRoomStatusForDate(currentDate: Date, storesData: ReturnType<typeof generateAllStoresDataForDate>) {
  return storesData.map((store, index) => {
    const config = STORE_CONFIGS[index];
    const totalRooms = store.roomCount;
    
    // 在住房 = 房量 × 入住率
    const occupiedTotal = Math.round(totalRooms * store.occupancy / 100);
    
    // 脏房：随机2-6间
    const dirty = randomIntInRange(2, 6);
    
    // 可售房 = 总房量 - 在住房 - 脏房
    const available = totalRooms - occupiedTotal - dirty;
    
    // 长租/短租比例（约85:15）
    const longTermRatio = 0.85;
    const longTerm = Math.round(occupiedTotal * longTermRatio);
    const shortTerm = occupiedTotal - longTerm;
    
    // 预抵/预离
    const arriving = randomIntInRange(15, 40);
    const departing = randomIntInRange(12, 35);
    
    return {
      storeName: store.storeName,
      totalRooms,
      available: Math.max(0, available),
      occupied: {
        total: occupiedTotal,
        longTerm,
        shortTerm
      },
      dirty,
      arriving,
      departing
    };
  });
}

/**
 * 生成服务质量数据
 */
export function generateServiceQualityForDate(currentDate: Date) {
  const baseScores = [78, 77, 76, 75, 74, 73];
  
  return STORE_CONFIGS.map((config, index) => {
    const baseNps = baseScores[index];
    return {
      storeName: config.storeName,
      nps: parseFloat((baseNps + randomInRange(-1, 2)).toFixed(1)),
      positiveRate: parseFloat((97 - index * 0.3 + randomInRange(-0.5, 0.5)).toFixed(1)),
      negativeRate: parseFloat((0.2 + index * 0.05 + randomInRange(-0.1, 0.1)).toFixed(1)),
      responseTime: parseFloat((1.8 + index * 0.1 + randomInRange(-0.2, 0.2)).toFixed(1)),
      completionRate: parseFloat((99.5 - index * 0.4 + randomInRange(-0.3, 0.3)).toFixed(1)),
      rank: index + 1
    };
  });
}

/**
 * 生成门店当日经营数据
 */
export function generateStoreDailyDataForDate(currentDate: Date, storesData: ReturnType<typeof generateAllStoresDataForDate>) {
  return storesData.map(store => {
    // 渠道分布（基础比例 + 随机波动）
    const protocol = parseFloat((33 - randomInRange(0, 3)).toFixed(1));
    const ota = parseFloat((25 + randomInRange(-1, 2)).toFixed(1));
    const tmc = parseFloat((18 + randomInRange(-1, 1)).toFixed(1));
    const miniapp = parseFloat((8 + randomInRange(-1, 1)).toFixed(1));
    const newMedia = parseFloat((11 + randomInRange(-1, 1)).toFixed(1));
    const other = parseFloat((100 - protocol - ota - tmc - miniapp - newMedia).toFixed(1));
    
    return {
      storeName: store.storeName,
      revenue: store.revenue,
      occupancy: store.occupancy,
      adr: store.adr,
      channelDistribution: {
        protocol,
        ota,
        tmc,
        miniapp,
        newMedia,
        other: Math.max(0, other)
      }
    };
  });
}

/**
 * 生成完整的日期驱动数据集
 */
export function generateFullDatasetForDate(currentDate: Date) {
  const storesData = generateAllStoresDataForDate(currentDate);
  const headerData = generateHeaderDataForDate(currentDate);
  const roomStatus = generateRoomStatusForDate(currentDate, storesData);
  const serviceQuality = generateServiceQualityForDate(currentDate);
  const storeDailyData = generateStoreDailyDataForDate(currentDate, storesData);

  // 确保所有字段都有有效值
  const safeHeaderData = {
    ...headerData,
    overallOccupancy: Number.isFinite(headerData.overallOccupancy) ? headerData.overallOccupancy :
      (storesData.reduce((sum, s) => sum + s.occupancy * s.roomCount, 0) /
       storesData.reduce((sum, s) => sum + s.roomCount, 0))
  };

  return {
    currentDate,
    headerData: safeHeaderData,
    storeData: storesData,
    roomStatus,
    serviceQuality,
    storeDailyData
  };
}

/**
 * 计算过去N天的趋势数据
 */
export function generateTrendData(days: number, endDate: Date) {
  const revenueTrend: { date: string; revenue: number; occupancy: number }[] = [];
  const occupancyTrend: { date: string; occupancy: number }[] = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(endDate);
    date.setDate(endDate.getDate() - i);
    
    const storesData = generateAllStoresDataForDate(date);
    const totalRevenue = storesData.reduce((sum, s) => sum + s.revenue, 0);
    const avgOccupancy = storesData.reduce((sum, s) => sum + s.occupancy, 0) / storesData.length;
    
    revenueTrend.push({
      date: formatDateCN(date),
      revenue: parseFloat(totalRevenue.toFixed(2))
    });
    
    occupancyTrend.push({
      date: formatDateCN(date),
      occupancy: parseFloat(avgOccupancy.toFixed(1))
    });
  }
  
  return { revenueTrend, occupancyTrend };
}

// 导出默认当前日期的数据
export function getCurrentDateData() {
  return generateFullDatasetForDate(new Date());
}
