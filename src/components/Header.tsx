import React, { useState, useEffect } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  pageTitles, 
  timeLabels, 
  formatDate as formatDateI18n, 
  formatTime as formatTimeI18n
} from '../i18n/translations';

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

// 右侧区域
const RightSection = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
`;

// 语言切换按钮
const LanguageToggle = styled.button`
  padding: 6px 16px;
  font-size: 13px;
  font-weight: 500;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.4);
  border-radius: 4px;
  color: #00f0ff;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
  
  &:hover {
    background: rgba(0, 240, 255, 0.2);
    border-color: rgba(0, 240, 255, 0.6);
  }
  
  .lang-icon {
    font-size: 16px;
  }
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
  const { currentDate, setCurrentDate, getValidToday } = useData();
  const { language, t, toggleLanguage, isZh, isEn } = useLanguage();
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
    const baseDate = new Date(2025, 3, 1);
    if (prevDate >= baseDate) {
      setCurrentDate(prevDate);
    }
  };

  // 回到今日
  const goToToday = () => {
    setCurrentDate(getValidToday());
  };

  // 检查是否可以后退
  const canGoPrev = () => {
    const baseDate = new Date(2025, 3, 1);
    return currentDate > baseDate;
  };

  // 格式化日期（使用多语言）
  const formatDisplayDate = (date: Date): string => {
    return formatDateI18n(date, language);
  };

  // 实时时间（使用多语言）
  const formatDisplayTime = (date: Date): string => {
    return formatTimeI18n(date, language);
  };

  return (
    <HeaderContainer>
      <LeftPlaceholder>
        <DateNav>
          <NavButton onClick={goToPrevDay} $disabled={!canGoPrev()}>
            ◀
          </NavButton>
          <DateText>
            {formatDisplayDate(currentDate)}
          </DateText>
          {!isToday() && (
            <TodayButton onClick={goToToday}>
              {t(timeLabels.backToToday)}
            </TodayButton>
          )}
        </DateNav>
      </LeftPlaceholder>
      
      <TitleWrapper>
        <MainTitle>
          {t(pageTitles.mainTitle)} | {t(pageTitles.subTitle)}
        </MainTitle>
        <DateDisplay>
          {t(timeLabels.dataDate)}：{formatDisplayDate(currentDate)}
        </DateDisplay>
      </TitleWrapper>
      
      <RightSection>
        <LanguageToggle onClick={toggleLanguage}>
          <span className="lang-icon">{isZh ? '🌐' : '🌐'}</span>
          <span>{isZh ? 'EN' : '中文'}</span>
        </LanguageToggle>
        <LiveIndicator $isHistory={!isToday()}>
          <div className="dot"></div>
          <span>
            {isToday() 
              ? `${t(timeLabels.liveData)} · ${formatDisplayTime(liveTime)}` 
              : t(timeLabels.historicalData)}
          </span>
        </LiveIndicator>
      </RightSection>
    </HeaderContainer>
  );
};

export default Header;