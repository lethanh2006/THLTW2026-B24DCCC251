import ColumnChart from '@/components/Chart/ColumnChart';
import LineChart from '@/components/Chart/LineChart';
import { WORKOUT_STATUS_MAP } from '@/pages/Fitness/constants';
import { calculateGoalProgress, formatDate } from '@/pages/Fitness/utils';
import type { GoalItem, HealthLog, WorkoutSession } from '@/types/fitness';
import { Card, Col, Empty, PageHeader, Row, Tag, Timeline } from 'antd';
import moment from 'moment';
import { useMemo } from 'react';
import { useModel } from 'umi';
import MetricCard from './MetricCard';
import '../style.less';

interface FitnessModel {
	workouts: WorkoutSession[];
	healthLogs: HealthLog[];
	goals: GoalItem[];
}

const getCurrentStreak = (workouts: WorkoutSession[]) => {
	const completedDates = new Set(
		workouts.filter((item) => item.status === 'completed').map((item) => moment(item.date).format('YYYY-MM-DD')),
	);

	let streak = 0;
	let cursor = moment();

	while (completedDates.has(cursor.format('YYYY-MM-DD'))) {
		streak += 1;
		cursor = cursor.subtract(1, 'day');
	}

	return streak;
};

const Dashboard: React.FC = () => {
	const { workouts, healthLogs, goals } = useModel('fitness' as never) as unknown as FitnessModel;

	const monthlyWorkouts = useMemo(() => {
		const currentMonth = moment().month();
		const currentYear = moment().year();
		return workouts.filter((item) => {
			const date = moment(item.date);
			return date.month() === currentMonth && date.year() === currentYear;
		});
	}, [workouts]);

	const totalCalories = useMemo(() => monthlyWorkouts.reduce((sum, item) => sum + item.calories, 0), [monthlyWorkouts]);

	const streak = useMemo(() => getCurrentStreak(workouts), [workouts]);

	const goalCompletion = useMemo(() => {
		if (!goals.length) {
			return 0;
		}
		const total = goals.reduce((sum, item) => sum + calculateGoalProgress(item), 0);
		return Math.round(total / goals.length);
	}, [goals]);

	const weeklyChart = useMemo(() => {
		const weekBuckets = [0, 0, 0, 0, 0];
		monthlyWorkouts.forEach((item) => {
			const day = moment(item.date).date();
			const weekIndex = Math.min(4, Math.floor((day - 1) / 7));
			weekBuckets[weekIndex] += 1;
		});

		return {
			xAxis: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5'],
			yAxis: [weekBuckets],
		};
	}, [monthlyWorkouts]);

	const weightLineChart = useMemo(() => {
		const sorted = [...healthLogs].sort((a, b) => moment(a.date).valueOf() - moment(b.date).valueOf());
		return {
			xAxis: sorted.map((item) => formatDate(item.date, 'DD/MM')),
			yAxis: [sorted.map((item) => item.weight)],
		};
	}, [healthLogs]);

	const latestWorkouts = useMemo(
		() => [...workouts].sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf()).slice(0, 5),
		[workouts],
	);

	return (
		<div className='fitness-page'>
			<PageHeader title='Dashboard thể dục và sức khỏe' subTitle='Tổng quan tiến độ tập luyện của bạn' />

			<Row gutter={[16, 16]}>
				<Col xs={24} md={12} xl={6}>
					<MetricCard title='Tổng buổi tập trong tháng' value={monthlyWorkouts.length} />
				</Col>
				<Col xs={24} md={12} xl={6}>
					<MetricCard title='Tổng calo đã đốt' value={totalCalories} suffix='kcal' />
				</Col>
				<Col xs={24} md={12} xl={6}>
					<MetricCard title='Số ngày tập liên tiếp' value={streak} suffix='ngày' />
				</Col>
				<Col xs={24} md={12} xl={6}>
					<MetricCard title='Mục tiêu hoàn thành' value={goalCompletion} suffix='%' />
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginTop: 16 }}>
				<Col xs={24} xl={12}>
					<Card className='fitness-section-card' title='Số buổi tập theo tuần'>
						<ColumnChart
							title='Buổi tập/tuần'
							xAxis={weeklyChart.xAxis}
							yAxis={weeklyChart.yAxis}
							yLabel={['Buổi tập']}
							height={300}
							formatY={(value: number) => `${value} buổi`}
						/>
					</Card>
				</Col>
				<Col xs={24} xl={12}>
					<Card className='fitness-section-card' title='Biến động cân nặng'>
						{weightLineChart.xAxis.length ? (
							<LineChart
								title='Cân nặng theo thời gian'
								xAxis={weightLineChart.xAxis}
								yAxis={weightLineChart.yAxis}
								yLabel={['Cân nặng']}
								height={300}
								formatY={(value: number) => `${value} kg`}
							/>
						) : (
							<Empty description='Chưa có dữ liệu cân nặng' />
						)}
					</Card>
				</Col>
			</Row>

			<Card className='fitness-section-card' style={{ marginTop: 16 }} title='5 buổi tập gần nhất'>
				{latestWorkouts.length ? (
					<Timeline>
						{latestWorkouts.map((item) => (
							<Timeline.Item key={item.id} color={item.status === 'completed' ? 'green' : 'red'}>
								<div>
									<strong>{formatDate(item.date)}</strong> - {item.exerciseName} [{item.workoutType}] ({item.duration}{' '}
									phút, {item.calories} kcal){' '}
									<Tag color={item.status === 'completed' ? 'green' : 'red'}>{WORKOUT_STATUS_MAP[item.status]}</Tag>
								</div>
								{item.note ? <div className='fitness-timeline-note'>{item.note}</div> : null}
							</Timeline.Item>
						))}
					</Timeline>
				) : (
					<Empty description='Chưa có buổi tập nào' />
				)}
			</Card>
		</div>
	);
};

export default Dashboard;
