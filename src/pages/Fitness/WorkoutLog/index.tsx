import { WORKOUT_STATUS_MAP, WORKOUT_TYPE_OPTIONS } from '@/pages/Fitness/constants';
import { formatDate } from '@/pages/Fitness/utils';
import type { WorkoutSession, WorkoutType } from '@/types/fitness';
import { Button, Card, DatePicker, Input, PageHeader, Popconfirm, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import moment, { type Moment } from 'moment';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';
import WorkoutFormModal from './WorkoutFormModal';
import '../style.less';

const { RangePicker } = DatePicker;

interface FitnessModel {
	workouts: WorkoutSession[];
	addWorkout: (payload: Omit<WorkoutSession, 'id'>) => void;
	updateWorkout: (id: string, payload: Omit<WorkoutSession, 'id'>) => void;
	deleteWorkout: (id: string) => void;
}

const WorkoutLog: React.FC = () => {
	const { workouts, addWorkout, updateWorkout, deleteWorkout } = useModel(
		'fitness' as never,
	) as unknown as FitnessModel;

	const [keyword, setKeyword] = useState<string>('');
	const [typeFilter, setTypeFilter] = useState<WorkoutType | 'all'>('all');
	const [dateRange, setDateRange] = useState<[Moment, Moment] | null>(null);
	const [visible, setVisible] = useState<boolean>(false);
	const [editingItem, setEditingItem] = useState<WorkoutSession | undefined>(undefined);

	const dataSource = useMemo(() => {
		return [...workouts]
			.filter((item) => item.exerciseName.toLowerCase().includes(keyword.trim().toLowerCase()))
			.filter((item) => (typeFilter === 'all' ? true : item.workoutType === typeFilter))
			.filter((item) => {
				if (!dateRange) {
					return true;
				}
				const current = moment(item.date);
				return current.isBetween(dateRange[0], dateRange[1], 'day', '[]');
			})
			.sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf());
	}, [workouts, keyword, typeFilter, dateRange]);

	const columns: ColumnsType<WorkoutSession> = [
		{
			title: 'Ngày',
			dataIndex: 'date',
			key: 'date',
			render: (value: string) => formatDate(value),
		},
		{
			title: 'Tên bài tập',
			dataIndex: 'exerciseName',
			key: 'exerciseName',
		},
		{
			title: 'Loại bài tập',
			dataIndex: 'workoutType',
			key: 'workoutType',
		},
		{
			title: 'Thời lượng (phút)',
			dataIndex: 'duration',
			key: 'duration',
		},
		{
			title: 'Calo đốt',
			dataIndex: 'calories',
			key: 'calories',
			render: (value: number) => `${value} kcal`,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'note',
			key: 'note',
			render: (value?: string) => value || '-',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (value: WorkoutSession['status']) => (
				<Tag color={value === 'completed' ? 'green' : 'red'}>{WORKOUT_STATUS_MAP[value]}</Tag>
			),
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => (
				<Space>
					<Button
						type='link'
						onClick={() => {
							setEditingItem(record);
							setVisible(true);
						}}
					>
						Sửa
					</Button>
					<Popconfirm title='Bạn chắc chắn muốn xóa buổi tập này?' onConfirm={() => deleteWorkout(record.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div className='fitness-page'>
			<PageHeader title='Nhật ký tập luyện' subTitle='Theo dõi chi tiết từng buổi tập' />

			<Card className='fitness-section-card'>
				<div className='fitness-title-row'>
					<Space size={12} wrap>
						<Input.Search
							allowClear
							placeholder='Tìm theo tên bài tập'
							onChange={(event) => setKeyword(event.target.value)}
							style={{ width: 240 }}
						/>
						<Select value={typeFilter} onChange={(value) => setTypeFilter(value)} style={{ width: 180 }}>
							<Select.Option value='all'>Tất cả loại bài tập</Select.Option>
							{WORKOUT_TYPE_OPTIONS.map((item) => (
								<Select.Option key={item} value={item}>
									{item}
								</Select.Option>
							))}
						</Select>
						<RangePicker format='DD/MM/YYYY' onChange={(value) => setDateRange((value as [Moment, Moment]) ?? null)} />
					</Space>

					<Button
						type='primary'
						onClick={() => {
							setEditingItem(undefined);
							setVisible(true);
						}}
					>
						Thêm buổi tập
					</Button>
				</div>

				<Table rowKey='id' dataSource={dataSource} columns={columns} pagination={{ pageSize: 8 }} />
			</Card>

			<WorkoutFormModal
				visible={visible}
				editingItem={editingItem}
				onCancel={() => {
					setVisible(false);
					setEditingItem(undefined);
				}}
				onSubmit={(payload) => {
					if (editingItem) {
						updateWorkout(editingItem.id, payload);
					} else {
						addWorkout(payload);
					}
					setVisible(false);
					setEditingItem(undefined);
				}}
			/>
		</div>
	);
};

export default WorkoutLog;
