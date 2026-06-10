import React from 'react';
import styled from 'styled-components';
import AIPredictionChart from './AIPredictionChart';
import RealTimeWarning from './RealTimeWarning';
import { useLanguage } from '../i18n/LanguageContext';

const FooterContainer = styled.footer`
  height: 85px;
  min-height: 85px;
  background: linear-gradient(90deg, rgba(10, 14, 39, 0.95) 0%, rgba(26, 31, 58, 0.95) 50%, rgba(10, 14, 39, 0.95) 100%);
  border-top: 1px solid rgba(0, 240, 255, 0.3);
  display: flex;
  align-items: center;
  padding: 0 15px;
  overflow: hidden;
  position: relative;
`;

const WarningSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 55%;
  height: 100%;
  padding: 8px 12px;
  border-right: 1px solid rgba(0, 240, 255, 0.3);
  flex-shrink: 0;
`;

const PredictionSection = styled.div`
  flex: 1;
  height: 100%;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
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

interface PredictionOverall {
  future30DaysOccupancy: number;
  weekendOccupancy: number;
  weekdayOccupancy: number;
  revenuePredictionGrowth: number;
}

interface StorePredictionItem {
  storeName: string;
  predictionOccupancy: string | number;
  storeType: string;
}

interface FooterProps {
  warningData: WarningItem[];
  prediction: {
    overall: PredictionOverall;
    storePrediction: StorePredictionItem[];
    future30DaysData?: Array<{
      date: string;
      dayOfWeek: string;
      predictedOccupancy: number;
    }>;
    revenueSuggestions?: {
      weekendPriceAdjustment: {
        type: string;
        percentage: number;
        fromPrice: number;
        toPrice: number;
      };
      weekdayStrategies: Array<{
        stores: string[];
        suggestion: string;
      }>;
    };
  };
  selectedStore: { storeName: string };
}

const Footer: React.FC<FooterProps> = ({ warningData, prediction, selectedStore }) => {
  const { language } = useLanguage();
  
  return (
    <FooterContainer>
      <WarningSection>
        <RealTimeWarning warningData={warningData} />
      </WarningSection>
      
      <PredictionSection>
        <AIPredictionChart 
          prediction={prediction}
          selectedStore={selectedStore}
        />
      </PredictionSection>
    </FooterContainer>
  );
};

export default Footer;
