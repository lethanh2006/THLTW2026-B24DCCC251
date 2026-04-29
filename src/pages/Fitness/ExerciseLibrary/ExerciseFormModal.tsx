import { DIFFICULTY_OPTIONS, MUSCLE_GROUP_OPTIONS } from '@/pages/Fitness/constants';
import type { DifficultyLevel, ExerciseItem, MuscleGroup } from '@/types/fitness';
import { Button, Form, Input, InputNumber, Modal, Select } from 'antd';
import { useEffect } from 'react';

interface ExerciseFormValues {
	name: string;
	muscleGroup: MuscleGroup;
	difficulty: DifficultyLevel;
	description: string;
	instructions: string;
	caloriesPerHour: number;
}

interface ExerciseFormModalProps {
	visible: boolean;
	onCancel: () => void;
	onSubmit: (payload: Omit<ExerciseItem, 'id'>) => void;
	editingItem?: ExerciseItem;
}

const ExerciseFormModal: React.FC<ExerciseFormModalProps> = ({ visible, onCancel, onSubmit, editingItem }) => {
	const [form] = Form.useForm<ExerciseFormValues>();

	useEffect(() => {
		if (!visible) {
			return;
		}

		if (editingItem) {
			form.setFieldsValue({
				name: editingItem.name,
				muscleGroup: editingItem.muscleGroup,
				difficulty: editingItem.difficulty,
				description: editingItem.description,
				instructions: editingItem.instructions,
				caloriesPerHour: editingItem.caloriesPerHour,
			});
			return;
		}

		form.resetFields();
		form.setFieldsValue({
			difficulty: 'Dễ',
			muscleGroup: 'Full Body',
		});
	}, [visible, editingItem, form]);

	const handleFinish = (values: ExerciseFormValues) => {
		onSubmit(values);
		form.resetFields();
	};

	return (
		<Modal
			destroyOnClose
			visible={visible}
			title={editingItem ? 'Sửa bài tập' : 'Thêm bài tập mới'}
			footer={null}
			onCancel={onCancel}
		>
			<Form form={form} layout='vertical' onFinish={handleFinish}>
				<Form.Item label='Tên bài tập' name='name' rules={[{ required: true, message: 'Vui lòng nhập tên bài tập' }]}>
					<Input />
				</Form.Item>
				<Form.Item
					label='Nhóm cơ tác động'
					name='muscleGroup'
					rules={[{ required: true, message: 'Vui lòng chọn nhóm cơ' }]}
				>
					<Select>
						{MUSCLE_GROUP_OPTIONS.map((item) => (
							<Select.Option key={item} value={item}>
								{item}
							</Select.Option>
						))}
					</Select>
				</Form.Item>
				<Form.Item label='Mức độ khó' name='difficulty' rules={[{ required: true, message: 'Vui lòng chọn mức độ' }]}>
					<Select>
						{DIFFICULTY_OPTIONS.map((item) => (
							<Select.Option key={item} value={item}>
								{item}
							</Select.Option>
						))}
					</Select>
				</Form.Item>
				<Form.Item label='Mô tả ngắn' name='description' rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}>
					<Input.TextArea rows={2} />
				</Form.Item>
				<Form.Item
					label='Hướng dẫn chi tiết'
					name='instructions'
					rules={[{ required: true, message: 'Vui lòng nhập hướng dẫn thực hiện' }]}
				>
					<Input.TextArea rows={4} />
				</Form.Item>
				<Form.Item
					label='Calo đốt trung bình/giờ'
					name='caloriesPerHour'
					rules={[{ required: true, message: 'Vui lòng nhập calo/giờ' }]}
				>
					<InputNumber min={0} className='fullWidth' />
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

export default ExerciseFormModal;
