export type WorkoutType = 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
export type WorkoutStatus = 'completed' | 'missed';

export type GoalType = 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
export type GoalStatus = 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';

export type MuscleGroup =
	| 'Chest'
	| 'Back'
	| 'Legs'
	| 'Shoulders'
	| 'Arms'
	| 'Core'
	| 'Full Body';

export type DifficultyLevel = 'Dễ' | 'Trung bình' | 'Khó';

export interface WorkoutSession {
	id: string;
	date: string;
	exerciseName: string;
	workoutType: WorkoutType;
	duration: number;
	calories: number;
	note?: string;
	status: WorkoutStatus;
}

export interface HealthLog {
	id: string;
	date: string;
	weight: number;
	height: number;
	restingHeartRate: number;
	sleepHours: number;
}

export interface GoalItem {
	id: string;
	name: string;
	type: GoalType;
	targetValue: number;
	currentValue: number;
	deadline: string;
	status: GoalStatus;
}

export interface ExerciseItem {
	id: string;
	name: string;
	muscleGroup: MuscleGroup;
	difficulty: DifficultyLevel;
	description: string;
	instructions: string;
	caloriesPerHour: number;
}

export interface FitnessStorageData {
	workouts: WorkoutSession[];
	healthLogs: HealthLog[];
	goals: GoalItem[];
	exercises: ExerciseItem[];
}
