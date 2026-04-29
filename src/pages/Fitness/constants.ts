import type { DifficultyLevel, GoalStatus, GoalType, MuscleGroup, WorkoutStatus, WorkoutType } from '@/types/fitness';

export const WORKOUT_TYPE_OPTIONS: WorkoutType[] = ['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'];

export const WORKOUT_STATUS_MAP: Record<WorkoutStatus, string> = {
	completed: 'Hoàn thành',
	missed: 'Bỏ lỡ',
};

export const GOAL_TYPE_OPTIONS: GoalType[] = ['Giảm cân', 'Tăng cơ', 'Cải thiện sức bền', 'Khác'];

export const GOAL_STATUS_OPTIONS: GoalStatus[] = ['Đang thực hiện', 'Đã đạt', 'Đã hủy'];

export const MUSCLE_GROUP_OPTIONS: MuscleGroup[] = [
	'Chest',
	'Back',
	'Legs',
	'Shoulders',
	'Arms',
	'Core',
	'Full Body',
];

export const DIFFICULTY_OPTIONS: DifficultyLevel[] = ['Dễ', 'Trung bình', 'Khó'];
