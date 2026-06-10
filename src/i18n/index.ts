/**
 * 酒店集团BI大屏 - 多语言模块入口
 */

export { 
  Language,
  BilingualLabel,
  translations,
  getText,
  formatRevenue,
  formatPercent,
  formatDate,
  formatTime,
  formatShortDate,
  getStoreName,
  headerLabels,
  storeLabels,
  storeNames,
  channelLabels,
  memberLabels,
  revenueStructureLabels,
  roomStatusLabels,
  serviceQualityLabels,
  energyLabels,
  supplyChainLabels,
  conversionLabels,
  predictionLabels,
  warningLabels,
  timeLabels,
  pageTitles,
  panelTitles,
  unitLabels,
  chartTypeLabels,
  actionLabels,
  trendLabels,
} from './translations';

export { 
  LanguageProvider, 
  useLanguage,
  default as LanguageContext 
} from './LanguageContext';