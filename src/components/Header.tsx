import React, { useState, useEffect } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { useData } from '../contexts/DataContext';

// 闪烁动画 - 透明度 0.6-1.0
const blink = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
`;

const HeaderContainer = styled.header`
  height: 80px;
  background: linear-gradient(90deg, #0a0e27 0%, #1a1f3a 50%, #0a0e27 100%);
  border-bottom: 1px solid rgba(0, 240, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 40px;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.6), transparent);
  }
`;

// 左侧占位，保持标题居中
const LeftPlaceholder = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

// 日期导航
const DateNav = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const NavButton = styled.button<{ $disabled?: boolean }>`
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid ${props => props.$disabled ? 'rgba(0, 240, 255, 0.2)' : 'rgba(0, 240, 255, 0.4)'};
  background: ${props => props.$disabled ? 'transparent' : 'rgba(0, 240, 255, 0.1)'};
  color: ${props => props.$disabled ? 'rgba(255, 255, 255, 0.3)' : '#00f0ff'};
  cursor: ${props => props.$disabled ? 'not-allowed' : 'pointer'};
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.$disabled ? 'transparent' : 'rgba(0, 240, 255, 0.2)'};
  }
`;

const DateText = styled.div`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  min-width: 160px;
  text-align: center;
  padding: 0 8px;
`;

// 回到今日按钮
const TodayButton = styled.button`
  padding: 4px 12px;
  font-size: 12px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.4);
  border-radius: 4px;
  color: #00f0ff;
  cursor: pointer;
  transition: all 0.2s;
  margin-left: 12px;
  
  &:hover {
    background: rgba(0, 240, 255, 0.2);
  }
`;

// 主标题容器
const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

// 主标题
const MainTitle = styled.h1`
  font-size: 28px;
  font-weight: bold;
  color: #ffffff;
  letter-spacing: 2px;
  margin: 0;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
  padding: 4px 20px;
  border-radius: 4px;
`;

// 数据日期
const DateDisplay = styled.div`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 1px;
  ${css`animation: ${blink} 2s ease-in-out infinite;`}
`;

// 右侧占位，保持标题居中
const RightSection = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
`;

// 实时时间指示器
const LiveIndicator = styled.div<{ $isHistory?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: ${props => props.$isHistory ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.6)'};
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props => props.$isHistory ? '#ffd93d' : '#00ff88'};
    ${props => !props.$isHistory && css`animation: ${blink} 1s ease-in-out infinite;`}
  }
  
  .time {
    ${props => props.$isHistory && 'display: none;'}
  }
`;

const Header: React.FC = () => {
  const { currentDate, setCurrentDate, headerData, getValidToday } = useData();
  const [liveTime, setLiveTime] = useState(new Date());

  // 获取有效的"今日"日期
  const today = getValidToday();
  
  // 实时时钟更新
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 判断当前显示的是否是今天
  const isToday = () => {
    return today.getFullYear() === currentDate.getFullYear() &&
           today.getMonth() === currentDate.getMonth() &&
           today.getDate() === currentDate.getDate();
  };

  // 日期导航 - 只能往前看
  const goToPrevDay = () => {
    const prevDate = new Date(currentDate);
    prevDate.setDate(prevDate.getDate() - 1);
    // 限制：不能早于基准日期（2025年4月1日）
    const baseDate = new Date(2025, 3, 1);
    if (prevDate >= baseDate) {
      setCurrentDate(prevDate);
    }
  };

  // 回到今日
  const goToToday = () => {
    setCurrentDate(getValidToday());
  };

  // 检查是否可以前进/后退
  const canGoPrev = () => {
    const baseDate = new Date(2025, 3, 1);
    return currentDate > baseDate;
  };

  // 格式化日期
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekday = weekdays[date.getDay()];
    return `${year}年${month}月${day}日 ${weekday}`;
  };

  // 实时时间
  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  return (
    <HeaderContainer>
      <LeftPlaceholder>
        <DateNav>
          <NavButton onClick={goToPrevDay} $disabled={!canGoPrev()}>
            ◀
          </NavButton>
          <DateText>
            {formatDate(currentDate)}
          </DateText>
          {!isToday() && (
            <TodayButton onClick={goToToday}>
              回到今日
            </TodayButton>
          )}
        </DateNav>
      </LeftPlaceholder>
      
      <TitleWrapper>
        <MainTitle>酒店智慧经营BI大屏 | 集团全域管控 · 单店精益运营</MainTitle>
        <DateDisplay>
          数据日期：{formatDate(currentDate)}
        </DateDisplay>
      </TitleWrapper>
      
      <RightSection>
        <LiveIndicator $isHistory={!isToday()}>
          <div className="dot"></div>
          <span>{isToday() ? `实时数据 · ${formatTime(liveTime)}` : '历史数据'}</span>
          {!isToday() && <span className="time" style={{ display: 'none' }}>{formatTime(liveTime)}</span>}
        </LiveIndicator>
      </RightSection>
    </HeaderContainer>
  );
};

export default Header;
