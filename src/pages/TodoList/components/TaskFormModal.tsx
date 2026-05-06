import { Button, DatePicker, Form, Input, Modal, Select } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';

type Props = {
	visible: boolean;
	editingTask?: TodoList.TaskItem;
	loading?: boolean;
	onCancel: () => void;
	onSubmit: (values: TodoList.TaskFormValues) => void;
};

type TaskFormFields = {
	title: string;
	description: string;
	deadline: moment.Moment;
	priority: TodoList.TaskPriority;
	tags: string[];
};

const TaskFormModal: React.FC<Props> = ({ visible, editingTask, loading, onCancel, onSubmit }) => {
	const [form] = Form.useForm<TaskFormFields>();

	useEffect(() => {
		if (!visible) {
			return;
		}

		form.setFieldsValue({
			title: editingTask?.title,
			description: editingTask?.description,
			deadline: editingTask?.deadline ? moment(editingTask.deadline, 'YYYY-MM-DD') : undefined,
			priority: editingTask?.priority ?? 'medium',
			tags: editingTask?.tags ?? [],
		});
	}, [editingTask, form, visible]);

	return (
		<Modal
			destroyOnClose
			footer={null}
			maskClosable={false}
			title={editingTask ? 'Chỉnh sửa task' : 'Thêm task mới'}
			visible={visible}
			onCancel={onCancel}
		>
			<Form<TaskFormFields>
				form={form}
				layout='vertical'
				onFinish={(values) => {
					onSubmit({
						title: values.title.trim(),
						description: values.description.trim(),
						deadline: values.deadline.format('YYYY-MM-DD'),
						priority: values.priority,
						tags: values.tags ?? [],
					});
				}}
			>
				<Form.Item label='Tên task' name='title' rules={[{ required: true, message: 'Vui lòng nhập tên task' }]}>
					<Input placeholder='Ví dụ: Hoàn thiện dashboard' />
				</Form.Item>
				<Form.Item label='Mô tả' name='description' rules={[{ required: true, message: 'Vui lòng nhập mô tả task' }]}>
					<Input.TextArea autoSize={{ minRows: 4, maxRows: 6 }} placeholder='Mô tả ngắn về đầu việc' />
				</Form.Item>
				<Form.Item label='Deadline' name='deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}>
					<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
				</Form.Item>
				<Form.Item
					label='Mức độ ưu tiên'
					name='priority'
					rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên' }]}
				>
					<Select
						options={[
							{ value: 'high', label: 'Cao' },
							{ value: 'medium', label: 'Trung bình' },
							{ value: 'low', label: 'Thấp' },
						]}
					/>
				</Form.Item>
				<Form.Item label='Tag' name='tags'>
					<Select mode='tags' placeholder='Nhập tag rồi nhấn Enter' tokenSeparators={[',']} />
				</Form.Item>
				<div className='task-form-modal__footer'>
					<Button onClick={onCancel}>Hủy</Button>
					<Button htmlType='submit' loading={loading} type='primary'>
						{editingTask ? 'Cập nhật' : 'Thêm mới'}
					</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default TaskFormModal;
