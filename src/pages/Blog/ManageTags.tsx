import TagFormModal from './components/TagFormModal';
import { createTag, deleteTag, ensureBlogSeedData, getAllTags, getTagUsageMap, updateTag } from './storage';
import { BlogTag } from './types';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, message, Popconfirm, Space, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'umi';
import './style.less';

const ManageTagsPage = () => {
	const [tags, setTags] = useState<BlogTag[]>([]);
	const [usageMap, setUsageMap] = useState<Record<string, number>>({});
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [editingTag, setEditingTag] = useState<BlogTag | undefined>(undefined);

	const refresh = () => {
		ensureBlogSeedData();
		setTags(getAllTags());
		setUsageMap(getTagUsageMap());
	};

	useEffect(() => {
		refresh();
	}, []);

	const lowerCaseTagName = useMemo(() => tags.map((tag) => tag.name.toLowerCase()), [tags]);

	const columns: ColumnsType<BlogTag> = [
		{
			title: 'Ten the',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'So bai viet dang su dung',
			dataIndex: 'id',
			key: 'usage',
			render: (id: string) => usageMap[id] ?? 0,
		},
		{
			title: 'Tac vu',
			key: 'actions',
			width: 180,
			render: (_, record) => (
				<Space>
					<Button
						icon={<EditOutlined />}
						onClick={() => {
							setEditingTag(record);
							setVisibleModal(true);
						}}
					>
						Sua
					</Button>
					<Popconfirm
						title='Xoa tag nay se go bo khoi cac bai viet. Ban co chac chan?'
						onConfirm={() => {
							deleteTag(record.id);
							message.success('Da xoa tag');
							refresh();
						}}
					>
						<Button danger icon={<DeleteOutlined />}>
							Xoa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const handleSubmit = (name: string) => {
		if (!name.trim()) {
			message.error('Ten tag khong duoc de trong');
			return;
		}
		const normalized = name.trim().toLowerCase();
		const isDuplicate = editingTag
			? lowerCaseTagName.some((item, index) => item === normalized && tags[index].id !== editingTag.id)
			: lowerCaseTagName.includes(normalized);
		if (isDuplicate) {
			message.error('Tag da ton tai');
			return;
		}
		if (editingTag) {
			updateTag(editingTag.id, name);
			message.success('Da cap nhat tag');
		} else {
			createTag(name);
			message.success('Da tao tag moi');
		}
		setVisibleModal(false);
		setEditingTag(undefined);
		refresh();
	};

	return (
		<div className='blog-page'>
			<Space direction='vertical' className='blog-manager-toolbar' size={12}>
				<Typography.Title level={3}>Quan ly the tag</Typography.Title>
				<Space wrap>
					<Button
						type='primary'
						icon={<PlusOutlined />}
						onClick={() => {
							setEditingTag(undefined);
							setVisibleModal(true);
						}}
					>
						Them tag
					</Button>
					<Link to='/Blog/manage/posts'>Quan ly bai viet</Link>
				</Space>
			</Space>
			<Table rowKey='id' columns={columns} dataSource={tags} pagination={{ pageSize: 10 }} />

			<TagFormModal
				visible={visibleModal}
				editingTag={editingTag}
				onCancel={() => {
					setVisibleModal(false);
					setEditingTag(undefined);
				}}
				onSubmit={handleSubmit}
			/>
		</div>
	);
};

export default ManageTagsPage;
