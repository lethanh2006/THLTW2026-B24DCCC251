import { markdownToHtml } from './markdown';
import { ensureBlogSeedData, getAllTags, getPublishedPosts, incrementPostView } from './storage';
import { BlogPost, BlogTag } from './types';
import { ArrowLeftOutlined, EyeOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Empty, Space, Tag, Typography } from 'antd';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { Link, history, useParams } from 'umi';
import './style.less';

const BlogDetailPage = () => {
	const { slug } = useParams<{ slug: string }>();
	const [post, setPost] = useState<BlogPost | undefined>(undefined);
	const [tags, setTags] = useState<BlogTag[]>([]);
	const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);

	useEffect(() => {
		if (!slug) return;
		ensureBlogSeedData();
		const viewedPost = incrementPostView(slug);
		const latestPost = viewedPost ?? getPublishedPosts().find((item) => item.slug === slug);
		setPost(latestPost);
		const allTags = getAllTags();
		setTags(allTags);
		if (!latestPost) return;
		const related = getPublishedPosts()
			.filter((item) => item.id !== latestPost.id)
			.filter((item) => item.tags.some((tagId) => latestPost.tags.includes(tagId)))
			.slice(0, 3);
		setRelatedPosts(related);
	}, [slug]);

	const tagMap = useMemo(
		() =>
			tags.reduce<Record<string, string>>((acc, tag) => {
				acc[tag.id] = tag.name;
				return acc;
			}, {}),
		[tags],
	);

	if (!post) {
		return (
			<div className='blog-page'>
				<Empty description='Bai viet khong ton tai hoac da bi an'>
					<Button type='primary' onClick={() => history.push('/Blog')}>
						Quay lai danh sach
					</Button>
				</Empty>
			</div>
		);
	}

	return (
		<div className='blog-page blog-detail-page'>
			<Button icon={<ArrowLeftOutlined />} onClick={() => history.push('/Blog')} className='blog-back-btn'>
				Quay lai danh sach
			</Button>

			<Card className='blog-detail-card'>
				<img src={post.thumbnailUrl} alt={post.title} className='blog-detail-cover' />
				<Space direction='vertical' size={12} className='blog-detail-content'>
					<Typography.Title level={2}>{post.title}</Typography.Title>
					<Space wrap>
						<Avatar src={post.author.avatar} />
						<Typography.Text>{post.author.name}</Typography.Text>
						<Typography.Text type='secondary'>
							{moment(post.publishedAt ?? post.createdAt).format('DD/MM/YYYY HH:mm')}
						</Typography.Text>
						<Typography.Text type='secondary'>
							<EyeOutlined /> {post.viewCount} luot xem
						</Typography.Text>
					</Space>
					<Space wrap>
						{post.tags.map((tagId) => (
							<Tag key={tagId}>{tagMap[tagId] ?? tagId}</Tag>
						))}
					</Space>
					<div
						className='blog-markdown-content'
						dangerouslySetInnerHTML={{
							__html: markdownToHtml(post.content),
						}}
					/>
				</Space>
			</Card>

			<Card title='Bai viet lien quan' className='blog-related-card'>
				{relatedPosts.length ? (
					<Space direction='vertical' size={8} className='blog-related-list'>
						{relatedPosts.map((item) => (
							<Link to={`/Blog/post/${item.slug}`} key={item.id}>
								{item.title}
							</Link>
						))}
					</Space>
				) : (
					<Typography.Text type='secondary'>Chua co bai viet lien quan.</Typography.Text>
				)}
			</Card>
		</div>
	);
};

export default BlogDetailPage;
