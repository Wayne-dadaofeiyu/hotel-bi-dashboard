import React, { useState } from 'react';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';
import { getStoreName } from '../i18n/translations';

const MonitorContainer = styled.div`
  background: linear-gradient(135deg, rgba(10, 14, 39, 0.8) 0%, rgba(26, 31, 58, 0.8) 100%);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 12px;
  flex-shrink: 0;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.5), transparent);
  }
`;

const MonitorTitle = styled.h3`
  font-size: 14px;
  color: #00f0ff;
  margin: 0 0 8px 0;
  padding-left: 10px;
  border-left: 3px solid #00f0ff;
  font-weight: 500;
  letter-spacing: 1px;
`;

const StoreInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  background: rgba(0, 240, 255, 0.05);
  border-radius: 4px;
  margin-bottom: 8px;
  flex-shrink: 0;
  
  .store-name {
    font-size: 12px;
    color: #00f0ff;
    font-weight: 500;
  }
  
  .total-rooms {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
  }
`;

const TableWrapper = styled.div`
  flex: 1;
  overflow: auto;
  min-height: 0;
`;

const StatusTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.thead`
  background: rgba(0, 240, 255, 0.1);
  
  th {
    padding: 6px 8px;
    text-align: left;
    font-size: 10px;
    font-weight: 600;
    color: #ffffff;
    border-bottom: 1px solid rgba(0, 240, 255, 0.2);
    
    &:first-child {
      border-radius: 4px 0 0 0;
    }
    
    &:last-child {
      border-radius: 0 4px 0 0;
    }
  }
`;

const TableBody = styled.tbody`
  tr {
    transition: background 0.2s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
    }
    
    &.sub-row {
      background: rgba(0, 240, 255, 0.02);
      
      td {
        padding-left: 24px;
        font-size: 10px;
      }
    }
  }
  
  td {
    padding: 6px 8px;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.9);
    border-bottom: 1px solid rgba(0, 240, 255, 0.1);
    vertical-align: middle;
  }
`;

const StatusIndicator = styled.div<{ $color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props => props.$color};
    box-shadow: 0 0 6px ${props => props.$color};
  }
  
  .text {
    color: rgba(255, 255, 255, 0.9);
    font-size: 11px;
  }
`;

const ValueCell = styled.div`
  display: flex;
  align-items: baseline;
  gap: 2px;
  
  .number {
    font-size: 13px;
    font-weight: bold;
    color: #ffffff;
  }
  
  .unit {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.5);
  }
`;

const PercentageBar = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  
  .bar-container {
    flex: 1;
    height: 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    overflow: hidden;
  }
  
  .bar-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.3s ease;
  }
  
  .percentage {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.7);
    min-width: 35px;
    text-align: right;
  }
`;

const ExpandableRow = styled.tr<{ $expanded: boolean }>`
  cursor: pointer;
  
  .expand-icon {
    display: inline-block;
    margin-right: 4px;
    transition: transform 0.2s ease;
    transform: ${props => props.$expanded ? 'rotate(90deg)' : 'rotate(0deg)'};
    font-size: 8px;
    color: rgba(255, 255, 255, 0.5);
  }
`;

// 颜色映射
const STATUS_COLORS = {
  available: '#6bcb77',    // 可售房 - 绿色
  occupied: '#4d96ff',     // 在住房 - 蓝色
  longTerm: '#0056b3',     // 长租 - 深蓝
  shortTerm: '#82caff',    // 短租 - 浅蓝
  dirty: '#9ca3af',        // 脏房 - 灰色
  arriving: '#ffd93d',     // 预抵 - 橙色
  departing: '#ff6b6b'     // 预离 - 红色
};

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

interface RoomStatusMonitorProps {
  roomStatus: RoomStatusItem[];
  selectedStore: { storeName: string };
}

const RoomStatusMonitor: React.FC<RoomStatusMonitorProps> = ({
  roomStatus,
  selectedStore
}) => {
  const { language, t } = useLanguage();
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set(['occupied']));

  // 获取当前门店数据
  const currentStore = roomStatus.find(s => s.storeName === selectedStore.storeName) || roomStatus[0];

  if (!currentStore) return null;

  const totalRooms = currentStore.totalRooms;

  // 计算占比
  const calculatePercentage = (value: number) => ((value / totalRooms) * 100).toFixed(1);

  // 切换展开状态
  const toggleExpand = (rowId: string) => {
    setExpandedRows(prev => {
      const newSet = new Set(prev);
      if (newSet.has(rowId)) {
        newSet.delete(rowId);
      } else {
        newSet.add(rowId);
      }
      return newSet;
    });
  };

  // 多语言标签
  const labels = {
    title: language === 'zh' ? '实时房态监控' : 'Real-time Room Status',
    totalRooms: language === 'zh' ? '总房量' : 'Total Rooms',
    roomsUnit: language === 'zh' ? '间' : 'rooms',
    groupUnit: language === 'zh' ? '组' : 'groups',
    roomStatusType: language === 'zh' ? '房态类型' : 'Room Status',
    quantity: language === 'zh' ? '数量' : 'Quantity',
    percentage: language === 'zh' ? '占比' : 'Percentage',
    // 房态类型
    available: language === 'zh' ? '可售房' : 'Available',
    occupied: language === 'zh' ? '在住房' : 'Occupied',
    longTerm: language === 'zh' ? '├ 长租' : '├ Long-term',
    shortTerm: language === 'zh' ? '└ 短租' : '└ Short-term',
    dirty: language === 'zh' ? '脏房' : 'Dirty',
    arriving: language === 'zh' ? '预抵' : 'Arriving',
    departing: language === 'zh' ? '预离' : 'Departing'
  };

  // 房态数据（使用多语言）
  const statusData = [
    {
      id: 'available',
      type: labels.available,
      value: currentStore.available,
      color: STATUS_COLORS.available,
      expandable: false
    },
    {
      id: 'occupied',
      type: labels.occupied,
      value: currentStore.occupied.total,
      color: STATUS_COLORS.occupied,
      expandable: true,
      subItems: [
        { type: labels.longTerm, value: currentStore.occupied.longTerm, color: STATUS_COLORS.longTerm },
        { type: labels.shortTerm, value: currentStore.occupied.shortTerm, color: STATUS_COLORS.shortTerm }
      ]
    },
    {
      id: 'dirty',
      type: labels.dirty,
      value: currentStore.dirty,
      color: STATUS_COLORS.dirty,
      expandable: false
    },
    {
      id: 'arriving',
      type: labels.arriving,
      value: currentStore.arriving,
      color: STATUS_COLORS.arriving,
      unit: labels.groupUnit,
      expandable: false
    },
    {
      id: 'departing',
      type: labels.departing,
      value: currentStore.departing,
      color: STATUS_COLORS.departing,
      unit: labels.groupUnit,
      expandable: false
    }
  ];

  return (
    <MonitorContainer>
      <MonitorTitle>{labels.title}</MonitorTitle>
      
      <StoreInfo>
        <span className="store-name">{getStoreName(currentStore.storeName, language)}</span>
        <span className="total-rooms">{labels.totalRooms}: {totalRooms}{labels.roomsUnit}</span>
      </StoreInfo>
      
      <TableWrapper>
        <StatusTable>
          <TableHeader>
            <tr>
              <th>{labels.roomStatusType}</th>
              <th>{labels.quantity}</th>
              <th>{labels.percentage}</th>
            </tr>
          </TableHeader>
          <TableBody>
            {statusData.map((item) => (
              <React.Fragment key={item.id}>
                <ExpandableRow 
                  $expanded={expandedRows.has(item.id)}
                  onClick={() => item.expandable && toggleExpand(item.id)}
                >
                  <td>
                    <StatusIndicator $color={item.color}>
                      {item.expandable && <span className="expand-icon">▶</span>}
                      <span className="dot"></span>
                      <span className="text">{item.type}</span>
                    </StatusIndicator>
                  </td>
                  <td>
                    <ValueCell>
                      <span className="number">{item.value}</span>
                      <span className="unit">{item.unit || labels.roomsUnit}</span>
                    </ValueCell>
                  </td>
                  <td>
                    <PercentageBar>
                      <div className="bar-container">
                        <div 
                          className="bar-fill"
                          style={{ 
                            width: item.unit === labels.groupUnit ? '0%' : `${calculatePercentage(item.value)}%`,
                            background: item.color 
                          }}
                        />
                      </div>
                      <span className="percentage">
                        {item.unit === labels.groupUnit ? '-' : `${calculatePercentage(item.value)}%`}
                      </span>
                    </PercentageBar>
                  </td>
                </ExpandableRow>
                
                {/* 子行：长租/短租 */}
                {item.expandable && expandedRows.has(item.id) && item.subItems?.map((sub, idx) => (
                  <tr key={`${item.id}-${idx}`} className="sub-row">
                    <td>
                      <StatusIndicator $color={sub.color}>
                        <span className="dot"></span>
                        <span className="text">{sub.type}</span>
                      </StatusIndicator>
                    </td>
                    <td>
                      <ValueCell>
                        <span className="number">{sub.value}</span>
                        <span className="unit">{labels.roomsUnit}</span>
                      </ValueCell>
                    </td>
                    <td>
                      <PercentageBar>
                        <div className="bar-container">
                          <div 
                            className="bar-fill"
                            style={{ 
                              width: `${calculatePercentage(sub.value)}%`,
                              background: sub.color 
                            }}
                          />
                        </div>
                        <span className="percentage">{calculatePercentage(sub.value)}%</span>
                      </PercentageBar>
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </TableBody>
        </StatusTable>
      </TableWrapper>
    </MonitorContainer>
  );
};

export default RoomStatusMonitor;