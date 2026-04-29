import moment from 'moment';
import type { GoalItem } from '@/types/fitness';

export const calculateBmi = (weight: number, heightCm: number): number => {
	if (!weight || !heightCm) {
		return 0;
	}

	const heightMeter = heightCm / 100;
	return Number((weight / (heightMeter * heightMeter)).toFixed(1));
};

export const getBmiMeta = (bmi: number): { label: string; color: 'blue' | 'green' | 'gold' | 'red' } => {
	if (bmi < 18.5) {
		return { label: 'Thiếu cân', color: 'blue' };
	}
	if (bmi < 25) {
		return { label: 'Bình thường', color: 'green' };
	}
	if (bmi < 30) {
		return { label: 'Thừa cân', color: 'gold' };
	}
	return { label: 'Béo phì', color: 'red' };
};

export const calculateGoalProgress = (goal: GoalItem): number => {
	if (goal.targetValue <= 0) {
		return 0;
	}
	return Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
};

export const formatDate = (date: string, format = 'DD/MM/YYYY'): string => moment(date).format(format);
