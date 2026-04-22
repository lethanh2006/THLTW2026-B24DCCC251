import { defaultPosts, defaultTags } from './mockData';
import { BlogPost, BlogPostFormValues, BlogTag } from './types';

const BLOG_POSTS_KEY = 'blog_posts';
const BLOG_TAGS_KEY = 'blog_tags';

const hasWindow = () => typeof window !== 'undefined';

const safeParse = <T>(raw: string | null, fallback: T): T => {
	if (!raw) return fallback;
	try {
		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
};

const savePosts = (posts: BlogPost[]) => {
	if (!hasWindow()) return;
	window.localStorage.setItem(BLOG_POSTS_KEY, JSON.stringify(posts));
};

const saveTags = (tags: BlogTag[]) => {
	if (!hasWindow()) return;
	window.localStorage.setItem(BLOG_TAGS_KEY, JSON.stringify(tags));
};

const nowIso = () => new Date().toISOString();

export const ensureBlogSeedData = () => {
	if (!hasWindow()) return;
	const posts = safeParse<BlogPost[]>(window.localStorage.getItem(BLOG_POSTS_KEY), []);
	const tags = safeParse<BlogTag[]>(window.localStorage.getItem(BLOG_TAGS_KEY), []);
	if (!posts.length) savePosts(defaultPosts);
	if (!tags.length) saveTags(defaultTags);
};

export const getAllPosts = (): BlogPost[] => {
	if (!hasWindow()) return defaultPosts;
	ensureBlogSeedData();
	const posts = safeParse<BlogPost[]>(window.localStorage.getItem(BLOG_POSTS_KEY), defaultPosts);
	return posts.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
};

export const getPublishedPosts = (): BlogPost[] => {
	return getAllPosts()
		.filter((post) => post.status === 'published')
		.sort((a, b) => +new Date(b.publishedAt ?? b.createdAt) - +new Date(a.publishedAt ?? a.createdAt));
};

export const getAllTags = (): BlogTag[] => {
	if (!hasWindow()) return defaultTags;
	ensureBlogSeedData();
	const tags = safeParse<BlogTag[]>(window.localStorage.getItem(BLOG_TAGS_KEY), defaultTags);
	return tags.sort((a, b) => a.name.localeCompare(b.name));
};

export const createPost = (values: BlogPostFormValues): BlogPost => {
	const posts = getAllPosts();
	const createdAt = nowIso();
	const post: BlogPost = {
		id: `post-${Date.now()}`,
		title: values.title.trim(),
		slug: values.slug.trim(),
		summary: values.summary.trim(),
		content: values.content,
		thumbnailUrl: values.thumbnailUrl.trim(),
		tags: values.tags,
		status: values.status,
		viewCount: 0,
		createdAt,
		updatedAt: createdAt,
		publishedAt: values.status === 'published' ? createdAt : undefined,
		author: defaultPosts[0].author,
	};
	savePosts([post, ...posts]);
	return post;
};

export const updatePost = (id: string, values: BlogPostFormValues): BlogPost | undefined => {
	const posts = getAllPosts();
	const target = posts.find((item) => item.id === id);
	if (!target) return undefined;
	const updated: BlogPost = {
		...target,
		title: values.title.trim(),
		slug: values.slug.trim(),
		summary: values.summary.trim(),
		content: values.content,
		thumbnailUrl: values.thumbnailUrl.trim(),
		tags: values.tags,
		status: values.status,
		updatedAt: nowIso(),
		publishedAt:
			values.status === 'published'
				? target.publishedAt ?? nowIso()
				: target.publishedAt,
	};
	const mapped = posts.map((item) => (item.id === id ? updated : item));
	savePosts(mapped);
	return updated;
};

export const deletePost = (id: string): void => {
	const posts = getAllPosts();
	savePosts(posts.filter((item) => item.id !== id));
};

export const getPostBySlug = (slug: string): BlogPost | undefined => {
	return getAllPosts().find((post) => post.slug === slug);
};

export const incrementPostView = (slug: string): BlogPost | undefined => {
	const posts = getAllPosts();
	let changedPost: BlogPost | undefined;
	const mapped = posts.map((item) => {
		if (item.slug !== slug) return item;
		changedPost = {
			...item,
			viewCount: item.viewCount + 1,
		};
		return changedPost;
	});
	if (changedPost) savePosts(mapped);
	return changedPost;
};

export const createTag = (name: string): BlogTag => {
	const tags = getAllTags();
	const normalized = name.trim();
	const tag: BlogTag = {
		id: normalized.toLowerCase().replace(/\s+/g, '-'),
		name: normalized,
	};
	const exists = tags.some((item) => item.id === tag.id);
	if (exists) return tags.find((item) => item.id === tag.id) as BlogTag;
	saveTags([...tags, tag]);
	return tag;
};

export const updateTag = (id: string, name: string): BlogTag | undefined => {
	const tags = getAllTags();
	const found = tags.find((item) => item.id === id);
	if (!found) return undefined;
	const updated = { ...found, name: name.trim() };
	saveTags(tags.map((item) => (item.id === id ? updated : item)));
	return updated;
};

export const deleteTag = (id: string): void => {
	const tags = getAllTags();
	saveTags(tags.filter((item) => item.id !== id));
	const posts = getAllPosts();
	const syncedPosts = posts.map((post) => ({
		...post,
		tags: post.tags.filter((tagId) => tagId !== id),
	}));
	savePosts(syncedPosts);
};

export const getTagUsageMap = (): Record<string, number> => {
	const posts = getAllPosts();
	return posts.reduce<Record<string, number>>((acc, post) => {
		post.tags.forEach((tagId) => {
			acc[tagId] = (acc[tagId] ?? 0) + 1;
		});
		return acc;
	}, {});
};

export const isSlugDuplicated = (slug: string, ignoreId?: string): boolean => {
	const normalized = slug.trim();
	return getAllPosts().some((post) => post.slug === normalized && post.id !== ignoreId);
};
