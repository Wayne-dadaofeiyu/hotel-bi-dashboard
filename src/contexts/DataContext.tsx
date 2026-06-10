import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  generateFullDatasetForDate,
  generateTrendData,
  formatDateCN,
  BASE_DATE,
  ANNUAL_TARGET
} from '../data/dateDrivenData';
import {
  warningData as staticWarningData,
  channelData,
  memberData,
  memberConsumptionByStore,
  memberTrendData,
  revenueStructure,
  storeBusinessTypes,
  supplyChain,
  businessConversion,
  energyEfficiency,
  prediction
} from '../data/data';

// 类型定义
interface StoreDataItem {
  storeName: string;
  storeCode: string;
  roomCount: number;
  revenue: number;
  occupancy: number;
  adr: number;
  revPAR: number;
  gopRate: number;
  rank: number;
  trend: 'up' | 'down' | 'stable';
}

interface RoomStatusItem {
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

interface ServiceQualityItem {
  storeName: string;
  nps: number;
  positiveRate: number;
  negativeRate: number;
  responseTime: number;
  completionRate: number;
  rank: number;
}

interface StoreDailyDataItem {
  storeName: string;
  revenue: number;
  occupancy: number;
  adr: number;
  channelDistribution: {
    protocol: number;
    ota: number;
    tmc: number;
    miniapp: number;
    newMedia: number;
    other: number;
  };
}

interface HeaderData {
  todayRevenue: number;
  yoyGrowth: number;
  momGrowth: number;
  monthlyRevenue: number;
  annualTargetRate: number;
  overallOccupancy: number;
  clusterADR: number;
  revPAR: number;
  gopMargin: number;
  daysPassed?: number;
  annualRevenue?: number;
}

interface DataContextValue {
  // 日期相关
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  formattedDate: string;
  getValidToday: () => Date;
  
  // 业务数据
  storeData: StoreDataItem[];
  headerData: HeaderData;
  roomStatus: RoomStatusItem[];
  storeDailyData: StoreDailyDataItem[];
  serviceQuality: ServiceQualityItem[];
  
  // 静态数据
  warningData: typeof staticWarningData;
  channelData: typeof channelData;
  memberData: typeof memberData;
  memberConsumptionByStore: typeof memberConsumptionByStore;
  memberTrendData: typeof memberTrendData;
  revenueStructure: typeof revenueStructure;
  storeBusinessTypes: typeof storeBusinessTypes;
  supplyChain: typeof supplyChain;
  businessConversion: typeof businessConversion;
  energyEfficiency: typeof energyEfficiency;
  prediction: typeof prediction;
  
  // 趋势数据
  revenueTrend: { date: string; revenue: number }[];
  occupancyTrend: { date: string; occupancy: number }[];
  
  // 更新通知
  updateNotification: { visible: boolean; message: string };
  flashingFields: Set<string>;
}

const DataContext = createContext<DataContextValue | null>(null);

// 工具函数：生成随机波动
const randomVariation = (value: number, percentRange: number): number => {
  const variation = (Math.random() - 0.5) * 2 * percentRange / 100 * value;
  return parseFloat((value + variation).toFixed(2));
};

// 工具函数：生成随机整数波动
const randomIntVariation = (value: number, range: number, min: number = 0): number => {
  const variation = Math.floor(Math.random() * (range * 2 + 1)) - range;
  return Math.max(min, value + variation);
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 当前日期状态 - 始终使用系统当前日期
  const [currentDate, setCurrentDate] = useState<Date>(() => {
    const now = new Date();
    // 使用系统当前日期，不受年月限制
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  });
  
  // 获取有效的"今日"日期（用于日期选择器的最大限制）- 始终使用系统当前日期
  const getValidToday = useCallback(() => {
    const now = new Date();
    // 始终使用系统当前日期
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);
  
  // 设置日期的包装函数，确保日期在有效范围内
  const setDateWithValidation = useCallback((date: Date) => {
    const baseDate = new Date(2025, 3, 1); // 4月1日
    const validToday = getValidToday();
    
    // 确保日期在有效范围内
    const validDate = new Date(
      Math.max(baseDate.getTime(), Math.min(validToday.getTime(), date.getTime()))
    );
    setCurrentDate(validDate);
  }, [getValidToday]);
  
  // 根据日期生成初始数据
  const getInitialData = (date: Date) => {
    return generateFullDatasetForDate(date);
  };
  
  // 根据日期生成数据
  const [storeData, setStoreData] = useState<StoreDataItem[]>(() => {
    const initial = getInitialData(currentDate);
    return initial.storeData as StoreDataItem[];
  });
  const [headerData, setHeaderData] = useState<HeaderData>(() => {
    const initial = getInitialData(currentDate);
    return initial.headerData;
  });
  const [roomStatus, setRoomStatus] = useState<RoomStatusItem[]>(() => {
    const initial = getInitialData(currentDate);
    return initial.roomStatus as RoomStatusItem[];
  });
  const [storeDailyData, setStoreDailyData] = useState<StoreDailyDataItem[]>(() => {
    const initial = getInitialData(currentDate);
    return initial.storeDailyData as StoreDailyDataItem[];
  });
  const [serviceQuality, setServiceQuality] = useState<ServiceQualityItem[]>(() => {
    const initial = getInitialData(currentDate);
    return initial.serviceQuality as ServiceQualityItem[];
  });
  
  const [updateNotification, setUpdateNotification] = useState({ visible: false, message: '' });
  const [flashingFields, setFlashingFields] = useState<Set<string>>(new Set());
  
  // 用于防止重叠更新的锁
  const updateLockRef = useRef(false);

  // 格式化日期显示
  const formattedDate = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    const day = currentDate.getDate();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekday = weekdays[currentDate.getDay()];
    return `${year}年${month}月${day}日 ${weekday}`;
  }, [currentDate]);

  // 当日期变化时，重新生成数据
  useEffect(() => {
    const dataset = generateFullDatasetForDate(currentDate);
    setStoreData(dataset.storeData as StoreDataItem[]);
    setHeaderData(dataset.headerData);
    setRoomStatus(dataset.roomStatus as RoomStatusItem[]);
    setServiceQuality(dataset.serviceQuality as ServiceQualityItem[]);
    setStoreDailyData(dataset.storeDailyData as StoreDailyDataItem[]);
  }, [currentDate]);

  // 生成趋势数据
  const { revenueTrend, occupancyTrend } = useMemo(() => {
    const trends = generateTrendData(7, currentDate);
    return {
      revenueTrend: trends.revenueTrend,
      occupancyTrend: trends.occupancyTrend
    };
  }, [currentDate]);

  // 显示更新提示
  const showNotification = useCallback((message: string) => {
    setUpdateNotification({ visible: true, message });
    setTimeout(() => {
      setUpdateNotification({ visible: false, message: '' });
    }, 2000);
  }, []);

  // 添加闪烁效果
  const addFlashEffect = useCallback((field: string) => {
    setFlashingFields(prev => new Set(prev).add(field));
    setTimeout(() => {
      setFlashingFields(prev => {
        const newSet = new Set(prev);
        newSet.delete(field);
        return newSet;
      });
    }, 500);
  }, []);

  // 更新营收数据（±1%波动，保持排名）
  const updateRevenue = useCallback(() => {
    if (updateLockRef.current) return;
    updateLockRef.current = true;

    const revenueUpdates: Record<string, number> = {};
    
    setStoreData(prev => {
      const sortedByRevenue = [...prev].sort((a, b) => b.revenue - a.revenue);
      
      const updated = prev.map(store => {
        const newRevenue = randomVariation(store.revenue, 1);
        revenueUpdates[store.storeName] = newRevenue;
        return { ...store, revenue: newRevenue };
      });

      const newSorted = [...updated].sort((a, b) => b.revenue - a.revenue);
      let rankChanged = false;
      
      for (let i = 0; i < sortedByRevenue.length; i++) {
        if (sortedByRevenue[i].storeName !== newSorted[i].storeName) {
          rankChanged = true;
          break;
        }
      }

      if (rankChanged) {
        Object.keys(revenueUpdates).forEach(key => delete revenueUpdates[key]);
        updateLockRef.current = false;
        return prev;
      }

      return updated;
    });

    setStoreDailyData(prev => {
      return prev.map(store => ({
        ...store,
        revenue: revenueUpdates[store.storeName] || store.revenue
      }));
    });

    setHeaderData(prev => ({
      ...prev,
      todayRevenue: randomVariation(prev.todayRevenue, 1)
    }));

    addFlashEffect('revenue');
    updateLockRef.current = false;
  }, [addFlashEffect]);

  // 更新入住率数据（±0.5%波动）
  const updateOccupancy = useCallback(() => {
    if (updateLockRef.current) return;
    updateLockRef.current = true;

    const occupancyUpdates: Record<string, number> = {};
    
    setStoreData(prev => {
      const sortedByOccupancy = [...prev].sort((a, b) => b.occupancy - a.occupancy);
      
      const updated = prev.map(store => {
        const newOccupancy = randomVariation(store.occupancy, 0.5);
        occupancyUpdates[store.storeName] = newOccupancy;
        return { ...store, occupancy: newOccupancy };
      });

      const newSorted = [...updated].sort((a, b) => b.occupancy - a.occupancy);
      let rankChanged = false;
      
      for (let i = 0; i < sortedByOccupancy.length; i++) {
        if (sortedByOccupancy[i].storeName !== newSorted[i].storeName) {
          rankChanged = true;
          break;
        }
      }

      if (rankChanged) {
        Object.keys(occupancyUpdates).forEach(key => delete occupancyUpdates[key]);
        updateLockRef.current = false;
        return prev;
      }

      return updated;
    });

    setStoreDailyData(prev => {
      return prev.map(store => ({
        ...store,
        occupancy: occupancyUpdates[store.storeName] || store.occupancy
      }));
    });

    setRoomStatus(prev => {
      return prev.map(store => {
        const newOccupancy = occupancyUpdates[store.storeName];
        if (newOccupancy === undefined) return store;
        
        const totalRooms = store.totalRooms;
        const newOccupiedTotal = Math.round(totalRooms * newOccupancy / 100);
        const dirty = store.dirty;
        const available = totalRooms - newOccupiedTotal - dirty;
        
        const longTermRatio = store.occupied.longTerm / store.occupied.total;
        const longTerm = Math.round(newOccupiedTotal * longTermRatio);
        const shortTerm = newOccupiedTotal - longTerm;
        
        return {
          ...store,
          available: Math.max(0, available),
          occupied: {
            total: newOccupiedTotal,
            longTerm,
            shortTerm
          }
        };
      });
    });

    setHeaderData(prev => {
      const totalOccupied = Object.values(occupancyUpdates).reduce((sum, occ) => sum + occ, 0);
      const avgOccupancy = totalOccupied / Object.keys(occupancyUpdates).length;
      return {
        ...prev,
        overallOccupancy: parseFloat(avgOccupancy.toFixed(1))
      };
    });

    addFlashEffect('occupancy');
    updateLockRef.current = false;
  }, [addFlashEffect]);

  // 更新房态数据
  const updateRoomStatus = useCallback(() => {
    if (updateLockRef.current) return;
    updateLockRef.current = true;

    const occupancyUpdates: Record<string, number> = {};

    setRoomStatus(prev => {
      return prev.map(store => {
        const totalRooms = store.totalRooms;
        let available = randomIntVariation(store.available, 2, 0);
        let dirty = randomIntVariation(store.dirty, 1, 0);
        let occupiedTotal = totalRooms - available - dirty;
        occupiedTotal = Math.max(0, occupiedTotal);
        
        const newOccupancy = parseFloat(((occupiedTotal / totalRooms) * 100).toFixed(1));
        occupancyUpdates[store.storeName] = newOccupancy;
        
        const longTermRatio = store.occupied.longTerm / store.occupied.total;
        let longTerm = Math.round(occupiedTotal * longTermRatio);
        let shortTerm = occupiedTotal - longTerm;
        
        const arriving = randomIntVariation(store.arriving, 2, 1);
        const departing = randomIntVariation(store.departing, 2, 1);

        return {
          ...store,
          available,
          dirty,
          occupied: {
            total: occupiedTotal,
            longTerm,
            shortTerm
          },
          arriving,
          departing
        };
      });
    });

    setStoreData(prev => {
      return prev.map(store => ({
        ...store,
        occupancy: occupancyUpdates[store.storeName] || store.occupancy
      }));
    });

    setStoreDailyData(prev => {
      return prev.map(store => ({
        ...store,
        occupancy: occupancyUpdates[store.storeName] || store.occupancy
      }));
    });

    setHeaderData(prev => {
      const totalOccupied = Object.values(occupancyUpdates).reduce((sum, occ) => sum + occ, 0);
      const avgOccupancy = totalOccupied / Object.keys(occupancyUpdates).length;
      return {
        ...prev,
        overallOccupancy: parseFloat(avgOccupancy.toFixed(1))
      };
    });

    addFlashEffect('roomStatus');
    updateLockRef.current = false;
  }, [addFlashEffect]);

  // 更新服务质量数据
  const updateServiceQuality = useCallback(() => {
    if (updateLockRef.current) return;
    updateLockRef.current = true;

    setServiceQuality(prev => {
      const sortedByNPS = [...prev].sort((a, b) => b.nps - a.nps);
      
      const updated = prev.map(item => {
        const newNps = randomVariation(item.nps, 0.5 / item.nps * 100);
        const newResponseTime = randomVariation(item.responseTime, 0.1 / item.responseTime * 100);
        
        return {
          ...item,
          nps: parseFloat(Math.min(100, Math.max(70, newNps)).toFixed(1)),
          responseTime: parseFloat(Math.max(1.5, Math.min(3, newResponseTime)).toFixed(1))
        };
      });

      const newSorted = [...updated].sort((a, b) => b.nps - a.nps);
      let rankChanged = false;
      
      for (let i = 0; i < sortedByNPS.length; i++) {
        if (sortedByNPS[i].storeName !== newSorted[i].storeName) {
          rankChanged = true;
          break;
        }
      }

      if (rankChanged) {
        updateLockRef.current = false;
        return prev;
      }

      return updated;
    });

    addFlashEffect('serviceQuality');
    updateLockRef.current = false;
  }, [addFlashEffect]);

  // 统一更新调度器
  useEffect(() => {
    const coreInterval = setInterval(() => {
      updateRevenue();
      updateOccupancy();
      showNotification('核心数据已更新');
    }, 15000);

    const roomInterval = setInterval(() => {
      updateRoomStatus();
      showNotification('房态数据已更新');
    }, 30000);

    const serviceInterval = setInterval(() => {
      updateServiceQuality();
      showNotification('服务质量数据已更新');
    }, 60000);

    return () => {
      clearInterval(coreInterval);
      clearInterval(roomInterval);
      clearInterval(serviceInterval);
    };
  }, [updateRevenue, updateOccupancy, updateRoomStatus, updateServiceQuality, showNotification]);

  const value: DataContextValue = {
    currentDate,
    setCurrentDate: setDateWithValidation,
    formattedDate,
    getValidToday,
    storeData,
    headerData,
    roomStatus,
    storeDailyData,
    serviceQuality,
    warningData: staticWarningData,
    channelData,
    memberData,
    memberConsumptionByStore,
    memberTrendData,
    revenueStructure,
    storeBusinessTypes,
    supplyChain,
    businessConversion,
    energyEfficiency,
    prediction,
    revenueTrend,
    occupancyTrend,
    updateNotification,
    flashingFields
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

// 自定义Hook
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

// 更新提示组件
export const UpdateNotification: React.FC = () => {
  const { updateNotification } = useData();
  
  if (!updateNotification.visible) return null;
  
  return (
    <div style={{
      position: 'fixed',
      top: '60px',
      right: '20px',
      background: 'rgba(0, 255, 136, 0.15)',
      border: '1px solid #00ff88',
      borderRadius: '6px',
      padding: '8px 16px',
      color: '#00ff88',
      fontSize: '13px',
      zIndex: 1000,
      animation: 'fadeInOut 2s ease-in-out',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>
      <span>✓</span>
      <span>{updateNotification.message}</span>
    </div>
  );
};

export default DataContext;
