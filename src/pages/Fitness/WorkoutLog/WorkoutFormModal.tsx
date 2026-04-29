import { WORKOUT_STATUS_MAP, WORKOUT_TYPE_OPTIONS } from '@/pages/Fitness/constants';
import type { WorkoutSession, WorkoutStatus, WorkoutType } from '@/types/fitness';
import { Button, DatePicker, Form, Input, InputNumber, Modal, Select } from 'antd';
import moment, { type Moment } from 'moment';
import { useEffect } from 'react';

interface WorkoutFormValues {
	date: Moment;
	exerciseName: string;
	workoutType: WorkoutType;
	duration: number;
	calories: number;
	note?: string;
	status: WorkoutStatus;
}

interface WorkoutFormModalProps {
	visible: boolean;
	onCancel: () => void;
	onSubmit: (payload: Omit<WorkoutSession, 'id'>) => void;
	editingItem?: WorkoutSession;
}

const WorkoutFormModal: React.FC<WorkoutFormModalProps> = ({ visible, onCancel, onSubmit, editingItem }) => {
	const [form] = Form.useForm<WorkoutFormValues>();

	useEffect(() => {
		if (!visible) {
			return;
		}

		if (editingItem) {
			form.setFieldsValue({
				date: moment(editingItem.date),
				exerciseName: editingItem.exerciseName,
				workoutType: editingItem.workoutType,
				duration: editingItem.duration,
				calories: editingItem.calories,
				note: editingItem.note,
				status: editingItem.status,
			});
			return;
		}

		form.resetFields();
		form.setFieldsValue({
			date: moment(),
			status: 'completed',
			workoutType: 'Cardio',
		});
	}, [visible, editingItem, form]);

	const handleFinish = (values: WorkoutFormValues) => {
		onSubmit({
			date: values.date.format('YYYY-MM-DD'),
			exerciseName: values.exerciseName,
			workoutType: values.workoutType,
			duration: values.duration,
			calories: values.calories,
			note: values.note,
			status: values.status,
		});
		form.resetFields();
	};

	return (
		<Modal
			destroyOnClose
			visible={visible}
			title={editingItem ? 'Sửa buổi tập' : 'Thêm buổi tập mới'}
			footer={null}
			onCancel={onCancel}
		>
			<Form form={form} layout='vertical' onFinish={handleFinish}>
				<Form.Item label='Ngày tập' name='date' rules={[{ required: true, message: 'Vui lòng chọn ngày tập' }]}>
					<DatePicker className='fullWidth' format='DD/MM/YYYY' />
				</Form.Item>
				<Form.Item
					label='Tên bài tập'
					name='exerciseName'
					rules={[{ required: true, message: 'Vui lòng nhập tên bài tập' }]}
				>
					<Input placeholder='Ví dụ: Chạy bộ 5km' />
				</Form.Item>
				<Form.Item
					label='Loại bài tập'
					name='workoutType'
					rules={[{ required: true, message: 'Vui lòng chọn loại bài tập' }]}
				>
					<Select>
						{WORKOUT_TYPE_OPTIONS.map((item) => (
							<Select.Option key={item} value={item}>
								{item}
							</Select.Option>
						))}
					</Select>
				</Form.Item>
				<Form.Item
					label='Thời lượng (phút)'
					name='duration'
					rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}
				>
					<InputNumber min={1} className='fullWidth' />
				</Form.Item>
				<Form.Item label='Calo đốt' name='calories' rules={[{ required: true, message: 'Vui lòng nhập số calo' }]}>
					<InputNumber min={0} className='fullWidth' />
				</Form.Item>
				<Form.Item label='Ghi chú' name='note'>
					<Input.TextArea rows={3} />
				</Form.Item>
				<Form.Item label='Trạng thái' name='status' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
					<Select>
						{(Object.keys(WORKOUT_STATUS_MAP) as WorkoutStatus[]).map((status) => (
							<Select.Option key={status} value={status}>
								{WORKOUT_STATUS_MAP[status]}
							</Select.Option>
						))}
					</Select>
				</Form.Item>
				<div className='form-footer'>
					<Button htmlType='submit' type='primary'>
						{editingItem ? 'Cập nhật' : 'Thêm mới'}
					</Button>
					<Button onClick={onCancel}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default WorkoutFormModal;
