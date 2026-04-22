export type BlogPostStatus = 'draft' | 'published';

export interface BlogAuthor {
	name: string;
	avatar: string;
	bio: string;
	skills: string[];
	socials: {
		facebook?: string;
		github?: string;
		linkedin?: string;
		website?: string;
	};
}

export interface BlogTag {
	id: string;
	name: string;
}

export interface BlogPost {
	id: string;
	title: string;
	slug: string;
	summary: string;
	content: string;
	thumbnailUrl: string;
	tags: string[];
	status: BlogPostStatus;
	viewCount: number;
	createdAt: string;
	updatedAt: string;
	publishedAt?: string;
	author: BlogAuthor;
}

export interface BlogPostFormValues {
	title: string;
	slug: string;
	summary: string;
	content: string;
	thumbnailUrl: string;
	tags: string[];
	status: BlogPostStatus;
}
