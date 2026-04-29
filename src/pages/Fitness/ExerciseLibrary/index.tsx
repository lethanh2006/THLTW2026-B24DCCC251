import { DIFFICULTY_OPTIONS, MUSCLE_GROUP_OPTIONS } from '@/pages/Fitness/constants';
import type { DifficultyLevel, ExerciseItem, MuscleGroup } from '@/types/fitness';
import { Button, Card, Col, Empty, Input, PageHeader, Popconfirm, Row, Select, Space, Tag } from 'antd';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';
import ExerciseDetailModal from './ExerciseDetailModal';
import ExerciseFormModal from './ExerciseFormModal';
import '../style.less';

interface FitnessModel {
	exercises: ExerciseItem[];
	addExercise: (payload: Omit<ExerciseItem, 'id'>) => void;
	updateExercise: (id: string, payload: Omit<ExerciseItem, 'id'>) => void;
	deleteExercise: (id: string) => void;
}

const getDifficultyColor = (difficulty: DifficultyLevel) => {
	if (difficulty === 'Dễ') {
		return 'green';
	}
	if (difficulty === 'Trung bình') {
		return 'gold';
	}
	return 'red';
};

const ExerciseLibrary: React.FC = () => {
	const { exercises, addExercise, updateExercise, deleteExercise } = useModel(
		'fitness' as never,
	) as unknown as FitnessModel;

	const [keyword, setKeyword] = useState<string>('');
	const [muscleFilter, setMuscleFilter] = useState<MuscleGroup | 'all'>('all');
	const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'all'>('all');
	const [detailVisible, setDetailVisible] = useState<boolean>(false);
	const [formVisible, setFormVisible] = useState<boolean>(false);
	const [selectedItem, setSelectedItem] = useState<ExerciseItem | undefined>(undefined);
	const [editingItem, setEditingItem] = useState<ExerciseItem | undefined>(undefined);

	const filteredExercises = useMemo(
		() =>
			exercises
				.filter((item) => item.name.toLowerCase().includes(keyword.trim().toLowerCase()))
				.filter((item) => (muscleFilter === 'all' ? true : item.muscleGroup === muscleFilter))
				.filter((item) => (difficultyFilter === 'all' ? true : item.difficulty === difficultyFilter)),
		[exercises, keyword, muscleFilter, difficultyFilter],
	);

	return (
		<div className='fitness-page'>
			<PageHeader title='Thư viện bài tập' subTitle='Tra cứu bài tập theo nhóm cơ và mức độ' />

			<Card className='fitness-section-card'>
				<div className='fitness-title-row'>
					<Space wrap>
						<Input.Search
							allowClear
							placeholder='Tìm theo tên bài tập'
							onChange={(event) => setKeyword(event.target.value)}
							style={{ width: 240 }}
						/>
						<Select value={muscleFilter} onChange={(value) => setMuscleFilter(value)} style={{ width: 180 }}>
							<Select.Option value='all'>Tất cả nhóm cơ</Select.Option>
							{MUSCLE_GROUP_OPTIONS.map((item) => (
								<Select.Option key={item} value={item}>
									{item}
								</Select.Option>
							))}
						</Select>
						<Select value={difficultyFilter} onChange={(value) => setDifficultyFilter(value)} style={{ width: 180 }}>
							<Select.Option value='all'>Tất cả mức độ</Select.Option>
							{DIFFICULTY_OPTIONS.map((item) => (
								<Select.Option key={item} value={item}>
									{item}
								</Select.Option>
							))}
						</Select>
					</Space>
					<Button
						type='primary'
						onClick={() => {
							setEditingItem(undefined);
							setFormVisible(true);
						}}
					>
						Thêm bài tập
					</Button>
				</div>

				{filteredExercises.length ? (
					<Row gutter={[16, 16]}>
						{filteredExercises.map((item) => (
							<Col xs={24} md={12} xl={8} key={item.id}>
								<Card
									className='fitness-grid-card'
									title={item.name}
									onClick={() => {
										setSelectedItem(item);
										setDetailVisible(true);
									}}
								>
									<Space direction='vertical' size={8} style={{ width: '100%' }}>
										<div>
											<Tag color='cyan'>{item.muscleGroup}</Tag>
											<Tag color={getDifficultyColor(item.difficulty)}>{item.difficulty}</Tag>
										</div>
										<div>{item.description}</div>
										<div>
											<strong>{item.caloriesPerHour} kcal/giờ</strong>
										</div>
										<Space>
											<Button
												type='link'
												onClick={(event) => {
													event.stopPropagation();
													setEditingItem(item);
													setFormVisible(true);
												}}
											>
												Sửa
											</Button>
											<Popconfirm title='Bạn chắc chắn muốn xóa bài tập này?' onConfirm={() => deleteExercise(item.id)}>
												<Button type='link' danger onClick={(event) => event.stopPropagation()}>
													Xóa
												</Button>
											</Popconfirm>
										</Space>
									</Space>
								</Card>
							</Col>
						))}
					</Row>
				) : (
					<Empty description='Không có bài tập phù hợp' />
				)}
			</Card>

			<ExerciseDetailModal
				visible={detailVisible}
				item={selectedItem}
				onCancel={() => {
					setDetailVisible(false);
					setSelectedItem(undefined);
				}}
			/>

			<ExerciseFormModal
				visible={formVisible}
				editingItem={editingItem}
				onCancel={() => {
					setFormVisible(false);
					setEditingItem(undefined);
				}}
				onSubmit={(payload) => {
					if (editingItem) {
						updateExercise(editingItem.id, payload);
					} else {
						addExercise(payload);
					}
					setFormVisible(false);
					setEditingItem(undefined);
				}}
			/>
		</div>
	);
};

export default ExerciseLibrary;
