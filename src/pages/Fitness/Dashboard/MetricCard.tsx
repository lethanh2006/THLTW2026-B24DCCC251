import { Card, Statistic } from 'antd';

interface MetricCardProps {
	title: string;
	value: number;
	suffix?: string;
	precision?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, suffix, precision }) => {
	return (
		<Card className='fitness-section-card'>
			<Statistic title={title} value={value} suffix={suffix} precision={precision} />
		</Card>
	);
};

export default MetricCard;
