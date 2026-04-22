import { Button, Form, Input, Modal } from 'antd';
import { BlogTag } from '../types';
import { useEffect } from 'react';

interface TagFormModalProps {
	visible: boolean;
	editingTag?: BlogTag;
	onCancel: () => void;
	onSubmit: (name: string) => void;
}

const TagFormModal = ({ visible, editingTag, onCancel, onSubmit }: TagFormModalProps) => {
	const [form] = Form.useForm<{ name: string }>();

	useEffect(() => {
		if (visible) {
			form.setFieldsValue({ name: editingTag?.name ?? '' });
		}
	}, [editingTag?.name, form, visible]);

	return (
		<Modal
			destroyOnClose
			visible={visible}
			onCancel={onCancel}
			footer={null}
			title={editingTag ? 'Sua tag' : 'Them tag moi'}
		>
			<Form form={form} layout='vertical' onFinish={(values) => onSubmit(values.name.trim())}>
				<Form.Item
					label='Ten tag'
					name='name'
					rules={[
						{ required: true, message: 'Vui long nhap ten tag' },
						{ min: 2, message: 'Ten tag toi thieu 2 ky tu' },
					]}
				>
					<Input placeholder='Vi du: React' />
				</Form.Item>
				<div className='form-footer'>
					<Button htmlType='submit' type='primary'>
						{editingTag ? 'Cap nhat' : 'Tao tag'}
					</Button>
					<Button onClick={onCancel}>Huy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default TagFormModal;
