import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';

// 横向滚动动画
const scrollAnimation = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
`;

// 闪烁动画
const blinkAnimation = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
`;

const Container = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
  flex-shrink: 0;
  
  .icon {
    color: #ff6b6b;
    font-size: 12px;
  }
  
  .title {
    color: #ffffff;
    font-size: 12px;
    font-weight: 500;
  }
`;

const ScrollContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  position: relative;
  
  &::before, &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 30px;
    z-index: 2;
    pointer-events: none;
  }
  
  &::before {
    left: 0;
    background: linear-gradient(90deg, rgba(10, 14, 39, 0.95) 0%, transparent 100%);
  }
  
  &::after {
    right: 0;
    background: linear-gradient(270deg, rgba(10, 14, 39, 0.95) 0%, transparent 100%);
  }
`;

const ScrollContent = styled.div`
  display: flex;
  gap: 20px;
  animation: ${scrollAnimation} 30s linear infinite;
  padding: 0 30px;
  
  &:hover {
    animation-play-state: paused;
  }
`;

const WarningCard = styled.div<{ $status: string }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 8px;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition: all 0.3s;
  
  ${props => {
    if (props.$status === 'warning') {
      return css`
        background: rgba(255, 217, 61, 0.15);
        border: 1px solid rgba(255, 217, 61, 0.5);
        animation: ${blinkAnimation} 3s ease-in-out infinite;
      `;
    }
    return css`
      background: rgba(107, 203, 119, 0.1);
      border: 1px solid rgba(107, 203, 119, 0.3);
    `;
  }}
  
  &:hover {
    transform: scale(1.02);
    box-shadow: 0 2px 12px rgba(0, 240, 255, 0.3);
  }
  
  .icon {
    font-size: 14px;
    flex-shrink: 0;
  }
  
  .content {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

const WarningType = styled.span<{ $status: string }>`
  font-size: 12px;
  font-weight: 600;
  ${props => props.$status === 'warning' ? 'color: #ffd93d;' : 'color: #6bcb77;'}
`;

const WarningDetail = styled.span`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.8);
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const SeverityBadge = styled.span<{ $severity: string }>`
  padding: 1px 6px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 500;
  flex-shrink: 0;
  
  ${props => {
    const severityEn = props.$severity;
    const isWarning = severityEn === 'Warning' || severityEn === '轻度';
    const isNormal = severityEn === 'Normal' || severityEn === '正常';
    const isError = severityEn === 'Error' || severityEn === '异常';
    
    if (isWarning) {
      return css`
        background: rgba(255, 217, 61, 0.25);
        color: #ffd93d;
      `;
    }
    if (isNormal) {
      return css`
        background: rgba(107, 203, 119, 0.25);
        color: #6bcb77;
      `;
    }
    if (isError) {
      return css`
        background: rgba(255, 107, 107, 0.25);
        color: #ff6b6b;
      `;
    }
    return css`
      background: rgba(0, 240, 255, 0.25);
      color: #00f0ff;
    `;
  }}
`;

interface WarningItem {
  id: number;
  warningType: string;
  severity: string;
  severityLevel: number;
  timeRange?: string;
  detail: string;
  suggestion: string;
  status: 'warning' | 'normal';
  icon: string;
}

interface RealTimeWarningProps {
  warningData: WarningItem[];
}

// 翻译映射
const warningTypeMap: Record<string, { zh: string; en: string }> = {
  '低入住时段预警': { zh: '低入住时段预警', en: 'Low Occupancy Alert' },
  '能耗异常': { zh: '能耗异常', en: 'Energy Anomaly' },
  '客诉超时': { zh: '客诉超时', en: 'Complaint Timeout' },
  '库存预警': { zh: '库存预警', en: 'Inventory Warning' },
};

const severityMap: Record<string, { zh: string; en: string }> = {
  '轻度': { zh: '轻度', en: 'Warning' },
  '正常': { zh: '正常', en: 'Normal' },
  '异常': { zh: '异常', en: 'Error' },
};

const RealTimeWarning: React.FC<RealTimeWarningProps> = ({ warningData }) => {
  const { language, t } = useLanguage();
  
  // 复制一份用于无缝滚动
  const scrollData = [...warningData, ...warningData];
  
  // 翻译预警类型
  const translateWarningType = (type: string): string => {
    const mapping = warningTypeMap[type];
    return mapping ? mapping[language] : type;
  };
  
  // 翻译严重程度
  const translateSeverity = (severity: string): string => {
    const mapping = severityMap[severity];
    return mapping ? mapping[language] : severity;
  };
  
  // 翻译详情（简单关键词替换）
  const translateDetail = (detail: string): string => {
    if (language === 'en') {
      return detail
        .replace(/正常区间/g, 'Normal Range')
        .replace(/共享管控成效/g, 'Shared Control Effective')
        .replace(/正常/g, 'Normal')
        .replace(/达标/g, 'Target Met')
        .replace(/充足/g, 'Sufficient')
        .replace(/布草/g, 'Linen')
        .replace(/食材/g, 'Food')
        .replace(/库存/g, 'Inventory')
        .replace(/共享供应链/g, 'Shared Supply Chain')
        .replace(/统一调配/g, 'Unified Allocation')
        .replace(/分钟/g, 'min')
        .replace(/秒/g, 's')
        .replace(/6店客诉响应时长均/g, 'Avg complaint response: ')
        .replace(/近7天6店平均入住率/g, '7-day avg occupancy: ')
        .replace(/国汇店最低/g, 'Guohui lowest')
        .replace(/6店能耗均在/g, '6-store energy: ')
        .replace(/入住率/g, 'occupancy')
        .replace(/最低/g, 'lowest')
        .replace(/平均/g, 'avg')
        .replace(/店/g, ' Store');
    }
    return detail;
  };

  return (
    <Container>
      <Header>
        <span className="icon">⚠️</span>
        <span className="title">{t('warning.realTimeWarning')}</span>
      </Header>
      
      <ScrollContainer>
        <ScrollContent>
          {scrollData.map((warning, index) => (
            <WarningCard 
              key={`${warning.id}-${index}`}
              $status={warning.status}
              title={`${translateWarningType(warning.warningType)}\n${translateDetail(warning.detail)}\n${language === 'zh' ? '建议' : 'Suggestion'}：${translateDetail(warning.suggestion)}`}
            >
              <span className="icon">{warning.icon}</span>
              <div className="content">
                <WarningType $status={warning.status}>
                  {translateWarningType(warning.warningType)}
                </WarningType>
                <SeverityBadge $severity={translateSeverity(warning.severity)}>
                  {translateSeverity(warning.severity)}
                </SeverityBadge>
                {warning.timeRange && (
                  <WarningDetail>{warning.timeRange}</WarningDetail>
                )}
                <WarningDetail>{translateDetail(warning.detail)}</WarningDetail>
              </div>
            </WarningCard>
          ))}
        </ScrollContent>
      </ScrollContainer>
    </Container>
  );
};

export default RealTimeWarning;