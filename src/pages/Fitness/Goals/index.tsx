import type { GoalItem } from '@/types/fitness';
import { Button, Card, Col, Empty, PageHeader, Row, Segmented } from 'antd';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';
import GoalCard from './GoalCard';
import GoalDrawerForm from './GoalDrawerForm';
import '../style.less';

interface FitnessModel {
	goals: GoalItem[];
	addGoal: (payload: Omit<GoalItem, 'id'>) => void;
	updateGoal: (id: string, payload: Omit<GoalItem, 'id'>) => void;
	updateGoalCurrentValue: (id: string, value: number) => void;
	deleteGoal: (id: string) => void;
}

const GoalsPage: React.FC = () => {
	const { goals, addGoal, updateGoal, updateGoalCurrentValue, deleteGoal } = useModel(
		'fitness' as never,
	) as unknown as FitnessModel;

	const [drawerVisible, setDrawerVisible] = useState<boolean>(false);
	const [editingItem, setEditingItem] = useState<GoalItem | undefined>(undefined);
	const [statusFilter, setStatusFilter] = useState<'Tất cả' | GoalItem['status']>('Tất cả');

	const filteredGoals = useMemo(
		() => goals.filter((item) => (statusFilter === 'Tất cả' ? true : item.status === statusFilter)),
		[goals, statusFilter],
	);

	return (
		<div className='fitness-page'>
			<PageHeader title='Quản lý mục tiêu' subTitle='Theo dõi tiến độ hoàn thành mục tiêu cá nhân' />

			<Card className='fitness-section-card'>
				<div className='fitness-title-row'>
					<Segmented
						options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']}
						value={statusFilter}
						onChange={(value) => setStatusFilter(value as 'Tất cả' | GoalItem['status'])}
					/>
					<Button
						type='primary'
						onClick={() => {
							setEditingItem(undefined);
							setDrawerVisible(true);
						}}
					>
						Thêm mục tiêu
					</Button>
				</div>

				{filteredGoals.length ? (
					<Row gutter={[16, 16]}>
						{filteredGoals.map((goal) => (
							<Col xs={24} md={12} xl={8} key={goal.id}>
								<GoalCard
									goal={goal}
									onUpdateCurrentValue={updateGoalCurrentValue}
									onEdit={(item) => {
										setEditingItem(item);
										setDrawerVisible(true);
									}}
									onDelete={deleteGoal}
								/>
							</Col>
						))}
					</Row>
				) : (
					<Empty description='Không có mục tiêu phù hợp bộ lọc' />
				)}
			</Card>

			<GoalDrawerForm
				visible={drawerVisible}
				editingItem={editingItem}
				onClose={() => {
					setDrawerVisible(false);
					setEditingItem(undefined);
				}}
				onSubmit={(payload) => {
					if (editingItem) {
						updateGoal(editingItem.id, payload);
					} else {
						addGoal(payload);
					}
					setDrawerVisible(false);
					setEditingItem(undefined);
				}}
			/>
		</div>
	);
};

export default GoalsPage;
