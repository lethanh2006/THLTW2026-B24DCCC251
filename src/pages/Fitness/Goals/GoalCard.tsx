import { calculateGoalProgress, formatDate } from '@/pages/Fitness/utils';
import type { GoalItem } from '@/types/fitness';
import { Button, Card, InputNumber, Popconfirm, Progress, Space, Tag, Typography } from 'antd';
import { useState } from 'react';

interface GoalCardProps {
	goal: GoalItem;
	onUpdateCurrentValue: (id: string, value: number) => void;
	onEdit: (item: GoalItem) => void;
	onDelete: (id: string) => void;
}

const getStatusColor = (status: GoalItem['status']) => {
	if (status === 'Đang thực hiện') {
		return 'processing';
	}
	if (status === 'Đã đạt') {
		return 'success';
	}
	return 'default';
};

const GoalCard: React.FC<GoalCardProps> = ({ goal, onUpdateCurrentValue, onEdit, onDelete }) => {
	const [value, setValue] = useState<number>(goal.currentValue);
	const progress = calculateGoalProgress(goal);

	return (
		<Card
			className='fitness-section-card'
			title={goal.name}
			extra={<Tag color={getStatusColor(goal.status)}>{goal.status}</Tag>}
		>
			<Space direction='vertical' size={8} style={{ width: '100%' }}>
				<Typography.Text>Loại: {goal.type}</Typography.Text>
				<Typography.Text>Mục tiêu: {goal.targetValue}</Typography.Text>
				<Typography.Text>Hiện tại: {goal.currentValue}</Typography.Text>
				<Typography.Text>Deadline: {formatDate(goal.deadline)}</Typography.Text>
				<Progress percent={progress} status={goal.status === 'Đã hủy' ? 'exception' : 'active'} />
				<Space wrap>
					<InputNumber
						className='fitness-goal-value-input'
						min={0}
						value={value}
						onChange={(next) => setValue(next ?? 0)}
						onBlur={() => onUpdateCurrentValue(goal.id, value)}
					/>
					<Button onClick={() => onUpdateCurrentValue(goal.id, value)}>Cập nhật nhanh</Button>
					<Button type='link' onClick={() => onEdit(goal)}>
						Sửa
					</Button>
					<Popconfirm title='Bạn chắc chắn muốn xóa mục tiêu này?' onConfirm={() => onDelete(goal.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			</Space>
		</Card>
	);
};

export default GoalCard;
