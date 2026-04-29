import { GOAL_STATUS_OPTIONS, GOAL_TYPE_OPTIONS } from '@/pages/Fitness/constants';
import type { GoalItem, GoalStatus, GoalType } from '@/types/fitness';
import { Button, DatePicker, Drawer, Form, Input, InputNumber, Select } from 'antd';
import moment, { type Moment } from 'moment';
import { useEffect } from 'react';

interface GoalFormValues {
	name: string;
	type: GoalType;
	targetValue: number;
	currentValue: number;
	deadline: Moment;
	status: GoalStatus;
}

interface GoalDrawerFormProps {
	visible: boolean;
	onClose: () => void;
	onSubmit: (payload: Omit<GoalItem, 'id'>) => void;
	editingItem?: GoalItem;
}

const GoalDrawerForm: React.FC<GoalDrawerFormProps> = ({ visible, onClose, onSubmit, editingItem }) => {
	const [form] = Form.useForm<GoalFormValues>();

	useEffect(() => {
		if (!visible) {
			return;
		}

		if (editingItem) {
			form.setFieldsValue({
				name: editingItem.name,
				type: editingItem.type,
				targetValue: editingItem.targetValue,
				currentValue: editingItem.currentValue,
				deadline: moment(editingItem.deadline),
				status: editingItem.status,
			});
			return;
		}

		form.resetFields();
		form.setFieldsValue({
			type: 'Giảm cân',
			status: 'Đang thực hiện',
			currentValue: 0,
			deadline: moment().add(30, 'day'),
		});
	}, [visible, editingItem, form]);

	const handleFinish = (values: GoalFormValues) => {
		onSubmit({
			name: values.name,
			type: values.type,
			targetValue: values.targetValue,
			currentValue: values.currentValue,
			deadline: values.deadline.format('YYYY-MM-DD'),
			status: values.status,
		});
		form.resetFields();
	};

	return (
		<Drawer
			destroyOnClose
			visible={visible}
			width={420}
			onClose={onClose}
			title={editingItem ? 'Cập nhật mục tiêu' : 'Thêm mục tiêu mới'}
		>
			<Form form={form} layout='vertical' onFinish={handleFinish}>
				<Form.Item label='Tên mục tiêu' name='name' rules={[{ required: true, message: 'Vui lòng nhập tên mục tiêu' }]}>
					<Input />
				</Form.Item>
				<Form.Item label='Loại mục tiêu' name='type' rules={[{ required: true, message: 'Vui lòng chọn loại' }]}>
					<Select>
						{GOAL_TYPE_OPTIONS.map((item) => (
							<Select.Option key={item} value={item}>
								{item}
							</Select.Option>
						))}
					</Select>
				</Form.Item>
				<Form.Item
					label='Giá trị mục tiêu'
					name='targetValue'
					rules={[{ required: true, message: 'Vui lòng nhập giá trị mục tiêu' }]}
				>
					<InputNumber min={0} className='fullWidth' />
				</Form.Item>
				<Form.Item
					label='Giá trị hiện tại'
					name='currentValue'
					rules={[{ required: true, message: 'Vui lòng nhập giá trị hiện tại' }]}
				>
					<InputNumber min={0} className='fullWidth' />
				</Form.Item>
				<Form.Item label='Deadline' name='deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}>
					<DatePicker className='fullWidth' format='DD/MM/YYYY' />
				</Form.Item>
				<Form.Item label='Trạng thái' name='status' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
					<Select>
						{GOAL_STATUS_OPTIONS.map((item) => (
							<Select.Option key={item} value={item}>
								{item}
							</Select.Option>
						))}
					</Select>
				</Form.Item>

				<div className='form-footer'>
					<Button htmlType='submit' type='primary'>
						{editingItem ? 'Cập nhật' : 'Thêm mới'}
					</Button>
					<Button onClick={onClose}>Hủy</Button>
				</div>
			</Form>
		</Drawer>
	);
};

export default GoalDrawerForm;
