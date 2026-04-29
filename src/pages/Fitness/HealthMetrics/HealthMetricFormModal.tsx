import { calculateBmi, getBmiMeta } from '@/pages/Fitness/utils';
import type { HealthLog } from '@/types/fitness';
import { Button, DatePicker, Form, InputNumber, Modal, Tag, Typography } from 'antd';
import moment, { type Moment } from 'moment';
import { useEffect } from 'react';

interface HealthMetricFormValues {
	date: Moment;
	weight: number;
	height: number;
	restingHeartRate: number;
	sleepHours: number;
}

interface HealthMetricFormModalProps {
	visible: boolean;
	onCancel: () => void;
	onSubmit: (payload: Omit<HealthLog, 'id'>) => void;
	editingItem?: HealthLog;
}

const HealthMetricFormModal: React.FC<HealthMetricFormModalProps> = ({ visible, onCancel, onSubmit, editingItem }) => {
	const [form] = Form.useForm<HealthMetricFormValues>();

	useEffect(() => {
		if (!visible) {
			return;
		}

		if (editingItem) {
			form.setFieldsValue({
				date: moment(editingItem.date),
				weight: editingItem.weight,
				height: editingItem.height,
				restingHeartRate: editingItem.restingHeartRate,
				sleepHours: editingItem.sleepHours,
			});
			return;
		}

		form.resetFields();
		form.setFieldsValue({
			date: moment(),
		});
	}, [visible, editingItem, form]);

	const handleFinish = (values: HealthMetricFormValues) => {
		onSubmit({
			date: values.date.format('YYYY-MM-DD'),
			weight: values.weight,
			height: values.height,
			restingHeartRate: values.restingHeartRate,
			sleepHours: values.sleepHours,
		});
	};

	return (
		<Modal
			destroyOnClose
			visible={visible}
			title={editingItem ? 'Sửa nhật ký chỉ số' : 'Thêm nhật ký chỉ số'}
			footer={null}
			onCancel={onCancel}
		>
			<Form form={form} layout='vertical' onFinish={handleFinish}>
				<Form.Item label='Ngày' name='date' rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
					<DatePicker className='fullWidth' format='DD/MM/YYYY' />
				</Form.Item>
				<Form.Item label='Cân nặng (kg)' name='weight' rules={[{ required: true, message: 'Vui lòng nhập cân nặng' }]}>
					<InputNumber min={20} max={300} className='fullWidth' />
				</Form.Item>
				<Form.Item
					label='Chiều cao (cm)'
					name='height'
					rules={[{ required: true, message: 'Vui lòng nhập chiều cao' }]}
				>
					<InputNumber min={100} max={250} className='fullWidth' />
				</Form.Item>
				<Form.Item
					label='Nhịp tim lúc nghỉ (bpm)'
					name='restingHeartRate'
					rules={[{ required: true, message: 'Vui lòng nhập nhịp tim' }]}
				>
					<InputNumber min={30} max={180} className='fullWidth' />
				</Form.Item>
				<Form.Item label='Giờ ngủ' name='sleepHours' rules={[{ required: true, message: 'Vui lòng nhập giờ ngủ' }]}>
					<InputNumber min={0} max={24} step={0.1} className='fullWidth' />
				</Form.Item>

				<Form.Item shouldUpdate noStyle>
					{({ getFieldValue }) => {
						const weight = getFieldValue('weight') as number | undefined;
						const height = getFieldValue('height') as number | undefined;
						if (!weight || !height) {
							return null;
						}
						const bmi = calculateBmi(weight, height);
						const meta = getBmiMeta(bmi);
						return (
							<Typography.Text>
								BMI dự kiến: <strong>{bmi}</strong> <Tag color={meta.color}>{meta.label}</Tag>
							</Typography.Text>
						);
					}}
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

export default HealthMetricFormModal;
