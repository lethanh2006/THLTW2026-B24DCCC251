import { BlogPost, BlogPostFormValues, BlogTag } from '../types';
import { Button, Form, Input, Modal, Select } from 'antd';
import { useEffect, useMemo } from 'react';

interface PostFormModalProps {
	visible: boolean;
	tags: BlogTag[];
	initialPost?: BlogPost;
	onCancel: () => void;
	onSubmit: (values: BlogPostFormValues) => void;
}

const createSlug = (value: string): string =>
	value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-');

const defaultValues: BlogPostFormValues = {
	title: '',
	slug: '',
	summary: '',
	content: '',
	thumbnailUrl: '',
	tags: [],
	status: 'draft',
};

const PostFormModal = ({ visible, tags, initialPost, onCancel, onSubmit }: PostFormModalProps) => {
	const [form] = Form.useForm<BlogPostFormValues>();
	const isEdit = !!initialPost;

	const initialValues = useMemo<BlogPostFormValues>(() => {
		if (!initialPost) return defaultValues;
		return {
			title: initialPost.title,
			slug: initialPost.slug,
			summary: initialPost.summary,
			content: initialPost.content,
			thumbnailUrl: initialPost.thumbnailUrl,
			tags: initialPost.tags,
			status: initialPost.status,
		};
	}, [initialPost]);

	useEffect(() => {
		if (visible) form.setFieldsValue(initialValues);
	}, [form, initialValues, visible]);

	return (
		<Modal
			destroyOnClose
			visible={visible}
			onCancel={onCancel}
			footer={null}
			title={isEdit ? 'Chinh sua bai viet' : 'Them bai viet moi'}
			width={800}
		>
			<Form
				layout='vertical'
				form={form}
				onFinish={(values) => onSubmit({ ...values, title: values.title.trim(), slug: values.slug.trim() })}
			>
				<Form.Item label='Tieu de' name='title' rules={[{ required: true, message: 'Vui long nhap tieu de' }]}>
					<Input
						onChange={(event) => {
							const currentSlug = form.getFieldValue('slug');
							if (!isEdit || !currentSlug) {
								form.setFieldsValue({ slug: createSlug(event.target.value) });
							}
						}}
					/>
				</Form.Item>
				<Form.Item
					label='Slug'
					name='slug'
					rules={[
						{ required: true, message: 'Vui long nhap slug' },
						{ pattern: /^[a-z0-9-]+$/, message: 'Slug chi gom chu thuong, so va dau gach ngang' },
					]}
				>
					<Input placeholder='vi-du-bai-viet-cua-ban' />
				</Form.Item>
				<Form.Item label='Tom tat' name='summary' rules={[{ required: true, message: 'Vui long nhap tom tat' }]}>
					<Input.TextArea rows={3} />
				</Form.Item>
				<Form.Item
					label='Noi dung (Markdown)'
					name='content'
					rules={[{ required: true, message: 'Vui long nhap noi dung' }]}
				>
					<Input.TextArea rows={8} />
				</Form.Item>
				<Form.Item
					label='Anh dai dien (URL)'
					name='thumbnailUrl'
					rules={[
						{ required: true, message: 'Vui long nhap URL anh dai dien' },
						{ type: 'url', message: 'URL khong hop le' },
					]}
				>
					<Input />
				</Form.Item>
				<Form.Item label='The tag' name='tags' rules={[{ required: true, message: 'Vui long chon it nhat 1 tag' }]}>
					<Select
						mode='multiple'
						options={tags.map((tag) => ({ label: tag.name, value: tag.id }))}
						placeholder='Chon the tag'
					/>
				</Form.Item>
				<Form.Item label='Trang thai' name='status' rules={[{ required: true, message: 'Vui long chon trang thai' }]}>
					<Select
						options={[
							{ label: 'Nhap', value: 'draft' },
							{ label: 'Da dang', value: 'published' },
						]}
					/>
				</Form.Item>
				<div className='form-footer'>
					<Button htmlType='submit' type='primary'>
						{isEdit ? 'Luu thay doi' : 'Tao bai viet'}
					</Button>
					<Button onClick={onCancel}>Huy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default PostFormModal;
