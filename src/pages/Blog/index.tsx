import BlogPostCard from './components/BlogPostCard';
import { ensureBlogSeedData, getAllTags, getPublishedPosts } from './storage';
import type { BlogPost, BlogTag } from './types';
import { Button, Col, Empty, Input, Pagination, Row, Space, Tag, Typography } from 'antd';
import _ from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'umi';
import './style.less';

const PAGE_SIZE = 9;

const Blog = () => {
	const [posts, setPosts] = useState<BlogPost[]>([]);
	const [tags, setTags] = useState<BlogTag[]>([]);
	const [activeTag, setActiveTag] = useState<string | undefined>(undefined);
	const [keyword, setKeyword] = useState<string>('');
	const [debouncedKeyword, setDebouncedKeyword] = useState<string>('');
	const [currentPage, setCurrentPage] = useState<number>(1);

	const refreshData = () => {
		ensureBlogSeedData();
		setPosts(getPublishedPosts());
		setTags(getAllTags());
	};

	useEffect(() => {
		refreshData();
	}, []);

	const debouncedSearch = useMemo(
		() =>
			_.debounce((value: string) => {
				setDebouncedKeyword(value.trim().toLowerCase());
			}, 300),
		[],
	);

	useEffect(() => {
		return () => debouncedSearch.cancel();
	}, [debouncedSearch]);

	useEffect(() => {
		setCurrentPage(1);
	}, [activeTag, debouncedKeyword]);

	const filteredPosts = useMemo(() => {
		return posts.filter((post) => {
			const matchedTag = activeTag ? post.tags.includes(activeTag) : true;
			const source = `${post.title} ${post.summary} ${post.content}`.toLowerCase();
			const matchedKeyword = debouncedKeyword ? source.includes(debouncedKeyword) : true;
			return matchedTag && matchedKeyword;
		});
	}, [activeTag, debouncedKeyword, posts]);

	const start = (currentPage - 1) * PAGE_SIZE;
	const currentPosts = filteredPosts.slice(start, start + PAGE_SIZE);

	return (
		<div className='blog-page'>
			<Space direction='vertical' className='blog-home-top' size={12}>
				<Typography.Title level={2} className='blog-page-title'>
					Blog Ca Nhan
				</Typography.Title>
				<Typography.Paragraph>
					Noi ban co the doc bai viet moi, tim theo tu khoa va loc nhanh theo tag.
				</Typography.Paragraph>
				<Space wrap>
					<Link to='/Blog/about'>
						<Button>Trang gioi thieu</Button>
					</Link>
					<Link to='/Blog/manage/posts'>
						<Button type='primary'>Quan ly bai viet</Button>
					</Link>
					<Link to='/Blog/manage/tags'>
						<Button>Quan ly tag</Button>
					</Link>
				</Space>
			</Space>

			<div className='blog-filter-panel'>
				<Input.Search
					allowClear
					placeholder='Tim bai viet theo tu khoa...'
					value={keyword}
					onChange={(event) => {
						const value = event.target.value;
						setKeyword(value);
						debouncedSearch(value);
					}}
				/>
				<Space wrap className='blog-tag-list'>
					<Tag
						color={!activeTag ? 'blue' : 'default'}
						onClick={() => setActiveTag(undefined)}
						className='blog-clickable-tag'
					>
						Tat ca
					</Tag>
					{tags.map((tag) => (
						<Tag
							key={tag.id}
							color={activeTag === tag.id ? 'blue' : 'default'}
							onClick={() => setActiveTag(tag.id)}
							className='blog-clickable-tag'
						>
							{tag.name}
						</Tag>
					))}
				</Space>
			</div>

			{currentPosts.length ? (
				<Row gutter={[16, 16]}>
					{currentPosts.map((post) => (
						<Col xs={24} md={12} lg={8} key={post.id}>
							<BlogPostCard post={post} tags={tags} onTagClick={setActiveTag} />
						</Col>
					))}
				</Row>
			) : (
				<Empty description='Khong tim thay bai viet phu hop' className='blog-empty' />
			)}

			<div className='blog-pagination-wrap'>
				<Pagination
					current={currentPage}
					pageSize={PAGE_SIZE}
					total={filteredPosts.length}
					onChange={(page) => setCurrentPage(page)}
					showSizeChanger={false}
				/>
			</div>
		</div>
	);
};

export default Blog;
