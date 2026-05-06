export const TASK_STORAGE_KEY = 'personal-kanban-tasks';

export const TASK_STATUS_META: Record<
	TodoList.TaskStatus,
	{ label: string; color: string; background: string; border: string }
> = {
	todo: {
		label: 'Cần làm',
		color: '#1d4ed8',
		background: '#eff6ff',
		border: '#bfdbfe',
	},
	doing: {
		label: 'Đang làm',
		color: '#b45309',
		background: '#fffbeb',
		border: '#fde68a',
	},
	done: {
		label: 'Hoàn thành',
		color: '#15803d',
		background: '#ecfdf5',
		border: '#bbf7d0',
	},
};

export const TASK_PRIORITY_META: Record<
	TodoList.TaskPriority,
	{ label: string; color: string }
> = {
	high: {
		label: 'Cao',
		color: 'volcano',
	},
	medium: {
		label: 'Trung bình',
		color: 'gold',
	},
	low: {
		label: 'Thấp',
		color: 'green',
	},
};
