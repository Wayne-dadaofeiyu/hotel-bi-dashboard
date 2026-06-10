import React from 'react';
import styled from 'styled-components';

const TaskList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  overflow-y: auto;
  padding-right: 5px;
`;

const TaskItem = styled.div<{ $priority: string }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.02);
  border-left: 3px solid ${props => {
    switch(props.$priority) {
      case 'high': return '#ff6b6b';
      case 'medium': return '#ffc107';
      default: return '#00d4ff';
    }
  }};
  border-radius: 4px;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(0, 212, 255, 0.1);
    transform: translateX(3px);
  }
`;

const TaskIcon = styled.div`
  font-size: 20px;
`;

const TaskContent = styled.div`
  flex: 1;
  
  .title {
    font-size: 12px;
    color: #ffffff;
    margin-bottom: 3px;
  }
  
  .detail {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.5);
  }
`;

const TaskStatus = styled.div<{ $status: string }>`
  padding: 3px 8px;
  border-radius: 10px;
  font-size: 10px;
  background: ${props => {
    switch(props.$status) {
      case 'pending': return 'rgba(255, 193, 7, 0.2)';
      case 'processing': return 'rgba(0, 212, 255, 0.2)';
      case 'completed': return 'rgba(0, 255, 136, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch(props.$status) {
      case 'pending': return '#ffc107';
      case 'processing': return '#00d4ff';
      case 'completed': return '#00ff88';
      default: return '#ffffff';
    }
  }};
`;

const DailyOperations: React.FC = () => {
  const tasks = [
    { icon: '🛎️', title: 'VIP客人入住准备', detail: '张先生, 15:00到达', priority: 'high', status: 'processing' },
    { icon: '🍽️', title: '宴会厅布置检查', detail: '年会筹备, 18:00开始', priority: 'high', status: 'pending' },
    { icon: '🧹', title: '楼层清洁巡查', detail: '8-12层, 已完成60%', priority: 'medium', status: 'processing' },
    { icon: '🔧', title: '空调设备维护', detail: '5楼会议室, 14:00', priority: 'low', status: 'pending' },
    { icon: '📊', title: '月度报表提交', detail: '财务部, 截止17:00', priority: 'medium', status: 'completed' }
  ];

  const getStatusText = (status: string) => {
    switch(status) {
      case 'pending': return '待处理';
      case 'processing': return '进行中';
      case 'completed': return '已完成';
      default: return status;
    }
  };

  return (
    <TaskList>
      {tasks.map((task, index) => (
        <TaskItem key={index} $priority={task.priority}>
          <TaskIcon>{task.icon}</TaskIcon>
          <TaskContent>
            <div className="title">{task.title}</div>
            <div className="detail">{task.detail}</div>
          </TaskContent>
          <TaskStatus $status={task.status}>{getStatusText(task.status)}</TaskStatus>
        </TaskItem>
      ))}
    </TaskList>
  );
};

export default DailyOperations;
