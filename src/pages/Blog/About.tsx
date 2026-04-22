import { blogAuthor } from './mockData';
import { FacebookFilled, GithubFilled, GlobalOutlined, LinkedinFilled } from '@ant-design/icons';
import { Avatar, Card, Space, Tag, Typography } from 'antd';
import './style.less';

const AboutBlogPage = () => {
	return (
		<div className='blog-page'>
			<Card className='blog-about-card'>
				<Space direction='vertical' size={14} className='blog-about-content'>
					<Avatar size={120} src={blogAuthor.avatar} />
					<Typography.Title level={2}>{blogAuthor.name}</Typography.Title>
					<Typography.Paragraph>{blogAuthor.bio}</Typography.Paragraph>
					<Space wrap>
						{blogAuthor.skills.map((skill) => (
							<Tag color='geekblue' key={skill}>
								{skill}
							</Tag>
						))}
					</Space>
					<Space size={16} wrap>
						<a href={blogAuthor.socials.facebook} target='_blank' rel='noreferrer'>
							<FacebookFilled /> Facebook
						</a>
						<a href={blogAuthor.socials.github} target='_blank' rel='noreferrer'>
							<GithubFilled /> Github
						</a>
						<a href={blogAuthor.socials.linkedin} target='_blank' rel='noreferrer'>
							<LinkedinFilled /> LinkedIn
						</a>
						<a href={blogAuthor.socials.website} target='_blank' rel='noreferrer'>
							<GlobalOutlined /> Website
						</a>
					</Space>
				</Space>
			</Card>
		</div>
	);
};

export default AboutBlogPage;
