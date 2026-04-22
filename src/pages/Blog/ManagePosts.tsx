import PostFormModal from './components/PostFormModal';
import {
	createPost,
	deletePost,
	ensureBlogSeedData,
	getAllPosts,
	getAllTags,
	isSlugDuplicated,
	updatePost,
} from './storage';
import { BlogPost, BlogPostFormValues, BlogTag } from './types';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Input, message, Popconfirm, Select, Space, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'umi';
import './style.less';

const ManagePostsPage = () => {
	const [posts, setPosts] = useState<BlogPost[]>([]);
	const [tags, setTags] = useState<BlogTag[]>([]);
	const [keyword, setKeyword] = useState<string>('');
	const [status, setStatus] = useState<'all' | 'draft' | 'published'>('all');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [editingPost, setEditingPost] = useState<BlogPost | undefined>(undefined);

	const refresh = () => {
		ensureBlogSeedData();
		setPosts(getAllPosts());
		setTags(getAllTags());
	};

	useEffect(() => {
		refresh();
	}, []);

	const tagMap = useMemo(
		() =>
			tags.reduce<Record<string, string>>((acc, item) => {
				acc[item.id] = item.name;
				return acc;
			}, {}),
		[tags],
	);

	const filteredPosts = useMemo(() => {
		return posts.filter((post) => {
			const matchedKeyword = keyword.trim() ? post.title.toLowerCase().includes(keyword.toLowerCase().trim()) : true;
			const matchedStatus = status === 'all' ? true : post.status === status;
			return matchedKeyword && matchedStatus;
		});
	}, [keyword, posts, status]);

	const columns: ColumnsType<BlogPost> = [
		{
			title: 'Tieu de',
			dataIndex: 'title',
			key: 'title',
			render: (value: string, record) => (
				<Space direction='vertical' size={2}>
					<Typography.Text strong>{value}</Typography.Text>
					<Typography.Text type='secondary'>/{record.slug}</Typography.Text>
				</Space>
			),
		},
		{
			title: 'Trang thai',
			dataIndex: 'status',
			key: 'status',
			render: (value: BlogPost['status']) => (
				<Tag color={value === 'published' ? 'success' : 'default'}>{value === 'published' ? 'Da dang' : 'Nhap'}</Tag>
			),
		},
		{
			title: 'The tag',
			dataIndex: 'tags',
			key: 'tags',
			render: (tagIds: string[]) => (
				<Space wrap>
					{tagIds.map((tagId) => (
						<Tag key={tagId}>{tagMap[tagId] ?? tagId}</Tag>
					))}
				</Space>
			),
		},
		{
			title: 'Luot xem',
			dataIndex: 'viewCount',
			key: 'viewCount',
			width: 100,
		},
		{
			title: 'Ngay tao',
			dataIndex: 'createdAt',
			key: 'createdAt',
			render: (value: string) => moment(value).format('DD/MM/YYYY HH:mm'),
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
							setEditingPost(record);
							setVisibleModal(true);
						}}
					>
						Sua
					</Button>
					<Popconfirm
						title='Ban chac chan muon xoa bai viet nay?'
						onConfirm={() => {
							deletePost(record.id);
							message.success('Da xoa bai viet');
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

	const handleSubmit = (values: BlogPostFormValues) => {
		if (isSlugDuplicated(values.slug, editingPost?.id)) {
			message.error('Slug da ton tai, vui long chon slug khac');
			return;
		}
		if (editingPost) {
			updatePost(editingPost.id, values);
			message.success('Da cap nhat bai viet');
		} else {
			createPost(values);
			message.success('Da tao bai viet moi');
		}
		setVisibleModal(false);
		setEditingPost(undefined);
		refresh();
	};

	return (
		<div className='blog-page'>
			<Space direction='vertical' className='blog-manager-toolbar' size={12}>
				<Typography.Title level={3}>Quan ly bai viet</Typography.Title>
				<Space wrap>
					<Input.Search
						allowClear
						placeholder='Tim kiem theo tieu de'
						value={keyword}
						onChange={(event) => setKeyword(event.target.value)}
						style={{ width: 280 }}
					/>
					<Select
						value={status}
						onChange={(value) => setStatus(value)}
						style={{ width: 180 }}
						options={[
							{ label: 'Tat ca trang thai', value: 'all' },
							{ label: 'Nhap', value: 'draft' },
							{ label: 'Da dang', value: 'published' },
						]}
					/>
					<Button
						type='primary'
						icon={<PlusOutlined />}
						onClick={() => {
							setEditingPost(undefined);
							setVisibleModal(true);
						}}
						disabled={!tags.length}
					>
						Them bai viet
					</Button>
					<Link to='/Blog/manage/tags'>Quan ly tag</Link>
				</Space>
				{!tags.length ? (
					<Typography.Text type='danger'>Hay tao it nhat mot tag truoc khi them bai viet.</Typography.Text>
				) : null}
			</Space>

			<Table rowKey='id' columns={columns} dataSource={filteredPosts} pagination={{ pageSize: 10 }} />

			<PostFormModal
				visible={visibleModal}
				tags={tags}
				initialPost={editingPost}
				onCancel={() => {
					setVisibleModal(false);
					setEditingPost(undefined);
				}}
				onSubmit={handleSubmit}
			/>
		</div>
	);
};

export default ManagePostsPage;
