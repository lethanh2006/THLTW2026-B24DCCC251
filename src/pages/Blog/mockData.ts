import { BlogAuthor, BlogPost, BlogTag } from './types';

export const blogAuthor: BlogAuthor = {
	name: 'Lê Đình Thành',
	avatar: 'data:image/jpeg;base64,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',
	bio: 'Frontend Developer yeu thich Viet ve React, UI/UX va chia se kinh nghiem lap trinh thuc chien.',
	skills: ['React', 'TypeScript', 'Ant Design', 'Node.js', 'Markdown'],
	socials: {
		facebook: 'https://facebook.com',
		github: 'https://github.com',
		linkedin: 'https://linkedin.com',
		website: 'https://example.com',
	},
};

export const defaultTags: BlogTag[] = [
	{ id: 'react', name: 'React' },
	{ id: 'typescript', name: 'TypeScript' },
	{ id: 'antd', name: 'Ant Design' },
	{ id: 'design', name: 'Design' },
	{ id: 'productivity', name: 'Productivity' },
	{ id: 'career', name: 'Career' },
	{ id: 'backend', name: 'Backend' },
];

const cover = (seed: number) => `https://picsum.photos/seed/blog-${seed}/1200/700`;

const contentTemplate = (title: string, topic: string) => `# ${title}

## Gioi thieu

Bai viet nay chia se kinh nghiem ve **${topic}** trong du an thuc te.

## Noi dung chinh

- Cach to chuc code de de bao tri.
- Ky thuat toi uu hieu nang va trai nghiem nguoi dung.
- Bai hoc rut ra sau moi lan release.

## Vi du

\`\`\`ts
const note = 'Write less, deliver more';
console.log(note);
\`\`\`

> Hay bat dau tu nhung thay doi nho nhung ro rang.

Tai lieu tham khao: [Ant Design](https://ant.design/components/overview/).
`;

export const defaultPosts: BlogPost[] = [
	{
		id: 'post-1',
		title: 'Xay dung he thong component tai su dung voi React',
		slug: 'xay-dung-component-tai-su-dung-react',
		summary: 'Tong hop cac nguyen tac de tao component de mo rong, de test va de bao tri.',
		content: contentTemplate('Xay dung he thong component tai su dung voi React', 'component architecture'),
		thumbnailUrl: cover(1),
		tags: ['react', 'design'],
		status: 'published',
		viewCount: 124,
		createdAt: '2026-01-04T08:30:00.000Z',
		updatedAt: '2026-01-04T08:30:00.000Z',
		publishedAt: '2026-01-05T09:00:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-2',
		title: 'Kinh nghiem toi uu hieu nang cho ung dung Ant Design 4',
		slug: 'toi-uu-hieu-nang-ant-design-4',
		summary: 'Danh sach check nhanh de giu app muot ma khi danh sach va bang du lieu lon.',
		content: contentTemplate('Kinh nghiem toi uu hieu nang cho ung dung Ant Design 4', 'performance tuning'),
		thumbnailUrl: cover(2),
		tags: ['antd', 'react'],
		status: 'published',
		viewCount: 89,
		createdAt: '2026-01-10T06:30:00.000Z',
		updatedAt: '2026-01-10T06:30:00.000Z',
		publishedAt: '2026-01-11T10:00:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-3',
		title: 'TypeScript practical tips trong du an lon',
		slug: 'typescript-practical-tips-du-an-lon',
		summary: 'Nhung meo su dung type giup giam bug va tang toc do code review.',
		content: contentTemplate('TypeScript practical tips trong du an lon', 'typing strategy'),
		thumbnailUrl: cover(3),
		tags: ['typescript', 'productivity'],
		status: 'published',
		viewCount: 146,
		createdAt: '2026-01-15T02:10:00.000Z',
		updatedAt: '2026-01-15T02:10:00.000Z',
		publishedAt: '2026-01-16T12:00:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-4',
		title: 'To chuc markdown content cho blog ca nhan',
		slug: 'to-chuc-markdown-content-blog-ca-nhan',
		summary: 'Huong dan cau truc bai viet ro rang de nguoi doc de theo doi.',
		content: contentTemplate('To chuc markdown content cho blog ca nhan', 'content workflow'),
		thumbnailUrl: cover(4),
		tags: ['productivity', 'design'],
		status: 'published',
		viewCount: 57,
		createdAt: '2026-01-20T03:00:00.000Z',
		updatedAt: '2026-01-20T03:00:00.000Z',
		publishedAt: '2026-01-21T08:30:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-5',
		title: 'Quy trinh review code nhanh ma chat luong',
		slug: 'quy-trinh-review-code-nhanh-chat-luong',
		summary: 'Checklist review giup team dong deu chat luong trong moi pull request.',
		content: contentTemplate('Quy trinh review code nhanh ma chat luong', 'code review process'),
		thumbnailUrl: cover(5),
		tags: ['career', 'productivity'],
		status: 'published',
		viewCount: 102,
		createdAt: '2026-01-25T04:00:00.000Z',
		updatedAt: '2026-01-25T04:00:00.000Z',
		publishedAt: '2026-01-26T11:30:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-6',
		title: 'Xay dung REST API nho gon cho side project',
		slug: 'xay-dung-rest-api-nho-gon-side-project',
		summary: 'Mot vai quy tac thiet ke API don gian de frontend ket noi de dang.',
		content: contentTemplate('Xay dung REST API nho gon cho side project', 'backend basics'),
		thumbnailUrl: cover(6),
		tags: ['backend', 'career'],
		status: 'published',
		viewCount: 78,
		createdAt: '2026-02-01T09:00:00.000Z',
		updatedAt: '2026-02-01T09:00:00.000Z',
		publishedAt: '2026-02-02T14:00:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-7',
		title: 'He thong tag thong minh cho noi dung blog',
		slug: 'he-thong-tag-thong-minh-blog',
		summary: 'Cach dat ten va nhom tag giup tim bai viet nhanh hon.',
		content: contentTemplate('He thong tag thong minh cho noi dung blog', 'taxonomy design'),
		thumbnailUrl: cover(7),
		tags: ['design', 'productivity'],
		status: 'published',
		viewCount: 32,
		createdAt: '2026-02-07T02:20:00.000Z',
		updatedAt: '2026-02-07T02:20:00.000Z',
		publishedAt: '2026-02-08T08:15:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-8',
		title: 'React state management: khi nao dung context',
		slug: 'react-state-management-khi-nao-dung-context',
		summary: 'Phan biet context, custom hook va external store trong bai toan thuc te.',
		content: contentTemplate('React state management: khi nao dung context', 'state management'),
		thumbnailUrl: cover(8),
		tags: ['react', 'typescript'],
		status: 'published',
		viewCount: 97,
		createdAt: '2026-02-12T06:00:00.000Z',
		updatedAt: '2026-02-12T06:00:00.000Z',
		publishedAt: '2026-02-13T10:45:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-9',
		title: 'Design system mini cho du an nho',
		slug: 'design-system-mini-cho-du-an-nho',
		summary: 'Bo quy uoc mau sac, spacing va typography de team lam viec nhat quan.',
		content: contentTemplate('Design system mini cho du an nho', 'design system'),
		thumbnailUrl: cover(9),
		tags: ['design', 'antd'],
		status: 'published',
		viewCount: 66,
		createdAt: '2026-02-16T11:00:00.000Z',
		updatedAt: '2026-02-16T11:00:00.000Z',
		publishedAt: '2026-02-17T11:00:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-10',
		title: 'Tu hoc lap trinh hieu qua trong 90 ngay',
		slug: 'tu-hoc-lap-trinh-hieu-qua-90-ngay',
		summary: 'Lo trinh hoc toi gian cho nguoi moi bat dau hoac chuyen huong.',
		content: contentTemplate('Tu hoc lap trinh hieu qua trong 90 ngay', 'learning roadmap'),
		thumbnailUrl: cover(10),
		tags: ['career', 'productivity'],
		status: 'published',
		viewCount: 185,
		createdAt: '2026-02-19T01:40:00.000Z',
		updatedAt: '2026-02-19T01:40:00.000Z',
		publishedAt: '2026-02-20T09:00:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-11',
		title: 'Bai viet dang nhap: toi uu quy trinh viet nhap',
		slug: 'bai-viet-dang-nhap-toi-uu-quy-trinh-viet-nhap',
		summary: 'Ban nhap dang duoc luu de tiep tuc chinh sua trong trang quan tri.',
		content: contentTemplate('Bai viet dang nhap: toi uu quy trinh viet nhap', 'draft workflow'),
		thumbnailUrl: cover(11),
		tags: ['productivity'],
		status: 'draft',
		viewCount: 0,
		createdAt: '2026-03-01T09:00:00.000Z',
		updatedAt: '2026-03-01T09:00:00.000Z',
		author: blogAuthor,
	},
	{
		id: 'post-12',
		title: 'Can ban markdown parser cho frontend',
		slug: 'can-ban-markdown-parser-frontend',
		summary: 'Nhung diem can luu y khi hien thi noi dung markdown tu nguon du lieu.',
		content: contentTemplate('Can ban markdown parser cho frontend', 'markdown rendering'),
		thumbnailUrl: cover(12),
		tags: ['react', 'typescript'],
		status: 'published',
		viewCount: 48,
		createdAt: '2026-03-03T09:00:00.000Z',
		updatedAt: '2026-03-03T09:00:00.000Z',
		publishedAt: '2026-03-04T09:00:00.000Z',
		author: blogAuthor,
	},
];
