import type { ExerciseItem, FitnessStorageData, GoalItem, HealthLog, WorkoutSession } from '@/types/fitness';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'fitness-tracker-data-v1';

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const defaultData: FitnessStorageData = {
	workouts: [
		{
			id: createId(),
			date: '2026-04-28',
			exerciseName: 'Chạy bộ 5km',
			workoutType: 'Cardio',
			duration: 45,
			calories: 420,
			note: 'Chạy bộ công viên',
			status: 'completed',
		},
		{
			id: createId(),
			date: '2026-04-27',
			exerciseName: 'Deadlift cơ bản',
			workoutType: 'Strength',
			duration: 60,
			calories: 500,
			note: 'Tập thân trên',
			status: 'completed',
		},
		{
			id: createId(),
			date: '2026-04-26',
			exerciseName: 'Vinyasa Flow',
			workoutType: 'Yoga',
			duration: 35,
			calories: 180,
			note: 'Thả lỏng và giãn cơ',
			status: 'completed',
		},
		{
			id: createId(),
			date: '2026-04-24',
			exerciseName: 'HIIT 20-10',
			workoutType: 'HIIT',
			duration: 30,
			calories: 350,
			note: 'Circuit tại nhà',
			status: 'missed',
		},
		{
			id: createId(),
			date: '2026-04-22',
			exerciseName: 'Đạp xe phục hồi',
			workoutType: 'Other',
			duration: 50,
			calories: 300,
			note: 'Đạp xe nhẹ',
			status: 'completed',
		},
	],
	healthLogs: [
		{
			id: createId(),
			date: '2026-04-10',
			weight: 72,
			height: 172,
			restingHeartRate: 72,
			sleepHours: 6.8,
		},
		{
			id: createId(),
			date: '2026-04-17',
			weight: 71.3,
			height: 172,
			restingHeartRate: 70,
			sleepHours: 7.1,
		},
		{
			id: createId(),
			date: '2026-04-24',
			weight: 70.8,
			height: 172,
			restingHeartRate: 68,
			sleepHours: 7.4,
		},
	],
	goals: [
		{
			id: createId(),
			name: 'Giảm 4kg trong 3 tháng',
			type: 'Giảm cân',
			targetValue: 4,
			currentValue: 1.8,
			deadline: '2026-07-30',
			status: 'Đang thực hiện',
		},
		{
			id: createId(),
			name: 'Chạy 5km dưới 30 phút',
			type: 'Cải thiện sức bền',
			targetValue: 1,
			currentValue: 0.6,
			deadline: '2026-06-15',
			status: 'Đang thực hiện',
		},
	],
	exercises: [
		{
			id: createId(),
			name: 'Push-up',
			muscleGroup: 'Chest',
			difficulty: 'Trung bình',
			description: 'Bài tập chống đẩy cơ bản cho ngực và tay sau.',
			instructions:
				'Đặt tay rộng hơn vai, giữ thân người thẳng, hạ ngực gần sàn và đẩy lên. Lặp lại theo số reps phù hợp.',
			caloriesPerHour: 420,
		},
		{
			id: createId(),
			name: 'Squat',
			muscleGroup: 'Legs',
			difficulty: 'Dễ',
			description: 'Tăng sức mạnh chân và cơ mông.',
			instructions:
				'Đứng chân rộng bằng vai, hạ hông xuống như ngồi ghế, giữ lưng thẳng, đứng lên bằng lực gót chân.',
			caloriesPerHour: 360,
		},
		{
			id: createId(),
			name: 'Burpee',
			muscleGroup: 'Full Body',
			difficulty: 'Khó',
			description: 'Bài tập toàn thân cường độ cao.',
			instructions:
				'Bắt đầu tư thế đứng, xuống plank, thực hiện push-up, bật nhảy lên và nhảy thẳng đứng. Giữ nhịp ổn định.',
			caloriesPerHour: 700,
		},
	],
};

const loadData = (): FitnessStorageData => {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) {
			return defaultData;
		}
		const parsed = JSON.parse(raw) as Partial<FitnessStorageData>;
		const normalizedWorkouts = (parsed.workouts ?? defaultData.workouts).map((item) => ({
			...item,
			exerciseName: item.exerciseName ?? item.note ?? item.workoutType,
		}));
		return {
			workouts: normalizedWorkouts,
			healthLogs: parsed.healthLogs ?? defaultData.healthLogs,
			goals: parsed.goals ?? defaultData.goals,
			exercises: parsed.exercises ?? defaultData.exercises,
		};
	} catch (error) {
		return defaultData;
	}
};

export default () => {
	const initialData = loadData();

	const [workouts, setWorkouts] = useState<WorkoutSession[]>(initialData.workouts);
	const [healthLogs, setHealthLogs] = useState<HealthLog[]>(initialData.healthLogs);
	const [goals, setGoals] = useState<GoalItem[]>(initialData.goals);
	const [exercises, setExercises] = useState<ExerciseItem[]>(initialData.exercises);

	useEffect(() => {
		const payload: FitnessStorageData = { workouts, healthLogs, goals, exercises };
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
	}, [workouts, healthLogs, goals, exercises]);

	const addWorkout = (payload: Omit<WorkoutSession, 'id'>) => {
		setWorkouts((prev) => [{ ...payload, id: createId() }, ...prev]);
	};

	const updateWorkout = (id: string, payload: Omit<WorkoutSession, 'id'>) => {
		setWorkouts((prev) => prev.map((item) => (item.id === id ? { ...payload, id } : item)));
	};

	const deleteWorkout = (id: string) => {
		setWorkouts((prev) => prev.filter((item) => item.id !== id));
	};

	const addHealthLog = (payload: Omit<HealthLog, 'id'>) => {
		setHealthLogs((prev) => [{ ...payload, id: createId() }, ...prev]);
	};

	const updateHealthLog = (id: string, payload: Omit<HealthLog, 'id'>) => {
		setHealthLogs((prev) => prev.map((item) => (item.id === id ? { ...payload, id } : item)));
	};

	const deleteHealthLog = (id: string) => {
		setHealthLogs((prev) => prev.filter((item) => item.id !== id));
	};

	const addGoal = (payload: Omit<GoalItem, 'id'>) => {
		setGoals((prev) => [{ ...payload, id: createId() }, ...prev]);
	};

	const updateGoal = (id: string, payload: Omit<GoalItem, 'id'>) => {
		setGoals((prev) => prev.map((item) => (item.id === id ? { ...payload, id } : item)));
	};

	const updateGoalCurrentValue = (id: string, currentValue: number) => {
		setGoals((prev) => prev.map((item) => (item.id === id ? { ...item, currentValue } : item)));
	};

	const deleteGoal = (id: string) => {
		setGoals((prev) => prev.filter((item) => item.id !== id));
	};

	const addExercise = (payload: Omit<ExerciseItem, 'id'>) => {
		setExercises((prev) => [{ ...payload, id: createId() }, ...prev]);
	};

	const updateExercise = (id: string, payload: Omit<ExerciseItem, 'id'>) => {
		setExercises((prev) => prev.map((item) => (item.id === id ? { ...payload, id } : item)));
	};

	const deleteExercise = (id: string) => {
		setExercises((prev) => prev.filter((item) => item.id !== id));
	};

	return {
		workouts,
		healthLogs,
		goals,
		exercises,
		addWorkout,
		updateWorkout,
		deleteWorkout,
		addHealthLog,
		updateHealthLog,
		deleteHealthLog,
		addGoal,
		updateGoal,
		updateGoalCurrentValue,
		deleteGoal,
		addExercise,
		updateExercise,
		deleteExercise,
	};
};
