import React from 'react';
import styled, { keyframes, css } from 'styled-components';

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
    switch (props.$severity) {
      case '轻度':
        return css`
          background: rgba(255, 217, 61, 0.25);
          color: #ffd93d;
        `;
      case '正常':
        return css`
          background: rgba(107, 203, 119, 0.25);
          color: #6bcb77;
        `;
      case '异常':
        return css`
          background: rgba(255, 107, 107, 0.25);
          color: #ff6b6b;
        `;
      default:
        return css`
          background: rgba(0, 240, 255, 0.25);
          color: #00f0ff;
        `;
    }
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

const RealTimeWarning: React.FC<RealTimeWarningProps> = ({ warningData }) => {
  // 复制一份用于无缝滚动
  const scrollData = [...warningData, ...warningData];

  return (
    <Container>
      <Header>
        <span className="icon">⚠️</span>
        <span className="title">实时异常预警</span>
      </Header>
      
      <ScrollContainer>
        <ScrollContent>
          {scrollData.map((warning, index) => (
            <WarningCard 
              key={`${warning.id}-${index}`}
              $status={warning.status}
              title={`${warning.warningType}\n${warning.detail}\n建议：${warning.suggestion}`}
            >
              <span className="icon">{warning.icon}</span>
              <div className="content">
                <WarningType $status={warning.status}>
                  {warning.warningType}
                </WarningType>
                <SeverityBadge $severity={warning.severity}>
                  {warning.severity}
                </SeverityBadge>
                {warning.timeRange && (
                  <WarningDetail>{warning.timeRange}</WarningDetail>
                )}
                <WarningDetail>{warning.detail}</WarningDetail>
              </div>
            </WarningCard>
          ))}
        </ScrollContent>
      </ScrollContainer>
    </Container>
  );
};

export default RealTimeWarning;

