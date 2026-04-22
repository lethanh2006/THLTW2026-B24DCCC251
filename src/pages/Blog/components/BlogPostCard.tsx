import { BlogPost, BlogTag } from '../types';
import { Avatar, Card, Space, Tag, Typography } from 'antd';
import moment from 'moment';
import { Link } from 'umi';

interface BlogPostCardProps {
	post: BlogPost;
	tags: BlogTag[];
	onTagClick?: (tagId: string) => void;
}

const BlogPostCard = ({ post, tags, onTagClick }: BlogPostCardProps) => {
	const tagMap = tags.reduce<Record<string, string>>((acc, tag) => {
		acc[tag.id] = tag.name;
		return acc;
	}, {});

	return (
		<Card
			hoverable
			className='blog-post-card'
			cover={<img src={post.thumbnailUrl} alt={post.title} className='blog-post-cover' />}
		>
			<Space direction='vertical' size={8} className='blog-card-content'>
				<Typography.Title level={4} className='blog-card-title'>
					<Link to={`/Blog/post/${post.slug}`}>{post.title}</Link>
				</Typography.Title>
				<Typography.Paragraph className='blog-card-summary'>{post.summary}</Typography.Paragraph>
				<Space size={8} wrap>
					<Avatar src={post.author.avatar} size={24} />
					<Typography.Text>{post.author.name}</Typography.Text>
					<Typography.Text type='secondary'>
						{moment(post.publishedAt ?? post.createdAt).format('DD/MM/YYYY')}
					</Typography.Text>
				</Space>
				<Space size={8} wrap>
					{post.tags.map((tagId) => (
						<Tag key={tagId} color='blue' onClick={() => onTagClick?.(tagId)} className='blog-clickable-tag'>
							{tagMap[tagId] ?? tagId}
						</Tag>
					))}
				</Space>
			</Space>
		</Card>
	);
};

export default BlogPostCard;
