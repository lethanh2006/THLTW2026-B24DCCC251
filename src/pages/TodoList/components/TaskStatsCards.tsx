import { Card, Col, Progress, Row, Statistic, Typography } from 'antd';
import { getTaskStats } from '../utils';
import '../index.less';

type Props = {
	tasks: TodoList.TaskItem[];
};

const TaskStatsCards: React.FC<Props> = ({ tasks }) => {
	const stats = getTaskStats(tasks);
	const completionRate = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

	return (
		<Row gutter={[16, 16]}>
			<Col xs={24} md={8}>
				<Card className='task-stat-card task-stat-card-total'>
					<Statistic title='Tổng số task' value={stats.total} />
				</Card>
			</Col>
			<Col xs={24} md={8}>
				<Card className='task-stat-card task-stat-card-completed'>
					<Statistic title='Task hoàn thành' value={stats.completed} />
				</Card>
			</Col>
			<Col xs={24} md={8}>
				<Card className='task-stat-card task-stat-card-overdue'>
					<Statistic title='Task quá hạn' value={stats.overdue} />
				</Card>
			</Col>
			<Col xs={24}>
				<Card className='task-hero-card' bordered={false}>
					<div className='task-hero-card__inner'>
						<div>
							<Typography.Text className='task-hero-card__eyebrow'>Tổng quan tiến độ</Typography.Text>
							<h2 className='task-hero-card__title'>Quản lý công việc cá nhân theo Kanban board</h2>
							<Typography.Paragraph className='task-hero-card__description'>
								Lọc nhanh bằng bảng danh sách và lưu dữ liệu xuống localStorage để không mất dữ liệu khi tải lại trang.
							</Typography.Paragraph>
						</div>
						<div className='task-hero-card__progress'>
							<Progress type='circle' percent={completionRate} strokeWidth={8} />
							<Typography.Text className='task-hero-card__progress-label'>Tỷ lệ hoàn thành</Typography.Text>
						</div>
					</div>
				</Card>
			</Col>
		</Row>
	);
};

export default TaskStatsCards;
