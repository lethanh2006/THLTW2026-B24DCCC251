import { calculateBmi, formatDate, getBmiMeta } from '@/pages/Fitness/utils';
import type { HealthLog } from '@/types/fitness';
import { Button, Card, PageHeader, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import moment from 'moment';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';
import HealthMetricFormModal from './HealthMetricFormModal';
import '../style.less';

interface FitnessModel {
	healthLogs: HealthLog[];
	addHealthLog: (payload: Omit<HealthLog, 'id'>) => void;
	updateHealthLog: (id: string, payload: Omit<HealthLog, 'id'>) => void;
	deleteHealthLog: (id: string) => void;
}

const HealthMetrics: React.FC = () => {
	const { healthLogs, addHealthLog, updateHealthLog, deleteHealthLog } = useModel(
		'fitness' as never,
	) as unknown as FitnessModel;

	const [visible, setVisible] = useState<boolean>(false);
	const [editingItem, setEditingItem] = useState<HealthLog | undefined>(undefined);

	const dataSource = useMemo(
		() => [...healthLogs].sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf()),
		[healthLogs],
	);

	const columns: ColumnsType<HealthLog> = [
		{
			title: 'Ngày',
			dataIndex: 'date',
			key: 'date',
			render: (value: string) => formatDate(value),
		},
		{
			title: 'Cân nặng (kg)',
			dataIndex: 'weight',
			key: 'weight',
		},
		{
			title: 'Chiều cao (cm)',
			dataIndex: 'height',
			key: 'height',
		},
		{
			title: 'BMI',
			key: 'bmi',
			render: (_, record) => {
				const bmi = calculateBmi(record.weight, record.height);
				const meta = getBmiMeta(bmi);
				return (
					<Space>
						<span>{bmi}</span>
						<Tag color={meta.color}>{meta.label}</Tag>
					</Space>
				);
			},
		},
		{
			title: 'Nhịp tim lúc nghỉ (bpm)',
			dataIndex: 'restingHeartRate',
			key: 'restingHeartRate',
		},
		{
			title: 'Giờ ngủ',
			dataIndex: 'sleepHours',
			key: 'sleepHours',
			render: (value: number) => `${value} giờ`,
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
					<Popconfirm title='Bạn chắc chắn muốn xóa bản ghi này?' onConfirm={() => deleteHealthLog(record.id)}>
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
			<PageHeader title='Nhật ký chỉ số sức khỏe' subTitle='Theo dõi cân nặng, BMI, nhịp tim và giấc ngủ' />

			<Card className='fitness-section-card'>
				<div className='fitness-title-row'>
					<div />
					<Button
						type='primary'
						onClick={() => {
							setEditingItem(undefined);
							setVisible(true);
						}}
					>
						Thêm chỉ số
					</Button>
				</div>
				<Table rowKey='id' dataSource={dataSource} columns={columns} pagination={{ pageSize: 8 }} />
			</Card>

			<HealthMetricFormModal
				visible={visible}
				editingItem={editingItem}
				onCancel={() => {
					setVisible(false);
					setEditingItem(undefined);
				}}
				onSubmit={(payload) => {
					if (editingItem) {
						updateHealthLog(editingItem.id, payload);
					} else {
						addHealthLog(payload);
					}
					setVisible(false);
					setEditingItem(undefined);
				}}
			/>
		</div>
	);
};

export default HealthMetrics;
