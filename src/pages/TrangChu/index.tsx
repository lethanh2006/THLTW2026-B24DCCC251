import { Button, Card, Col, Row } from 'antd';
import { Link, useModel } from 'umi';
import TaskStatsCards from '../TodoList/components/TaskStatsCards';
import './index.less';

const TrangChu = () => {
	const { data } = useModel('todolist');

	return (
		<div className='dashboard-page'>
			<TaskStatsCards tasks={data} />

			<Row gutter={[16, 16]} className='dashboard-page__quick-actions'>
				<Col xs={24} lg={14}>
					<Card className='dashboard-page__panel' bordered={false}>
						<div className='dashboard-page__panel-title'>Bắt đầu ngay</div>
						<h3 className='dashboard-page__panel-heading'>Đi đến Kanban board để thao tác nhanh với task</h3>
						<Link to='/todo-list'>
							<Button type='primary'>Mở trang task</Button>
						</Link>
					</Card>
				</Col>
				<Col xs={24} lg={10}>
					<Card className='dashboard-page__panel dashboard-page__panel--accent' bordered={false}>
						<div className='dashboard-page__panel-title'>Gợi ý sử dụng</div>
						<ul className='dashboard-page__tips'>
							<li>Thêm task mới bằng form modal.</li>
							<li>Kéo thả task giữa 3 cột để đổi trạng thái.</li>
							<li>Vào bảng danh sách để tìm kiếm, lọc và sắp xếp deadline.</li>
						</ul>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default TrangChu;
