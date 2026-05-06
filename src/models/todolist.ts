import { useEffect, useState } from 'react';

const STORAGE_KEY = 'personal-kanban-tasks';

const now = () => new Date().toISOString();

const toDate = (offsetDays: number) => {
	const date = new Date();
	date.setDate(date.getDate() + offsetDays);
	return date.toISOString().slice(0, 10);
};

const seedTasks: TodoList.TaskItem[] = [
	{
		id: 'task-seed-1',
		title: 'Thiết kế luồng Kanban board',
		description: 'Phác thảo bố cục 3 cột và hành vi kéo thả task giữa các trạng thái.',
		deadline: toDate(2),
		priority: 'high',
		tags: ['UI', 'Kanban'],
		status: 'todo',
		createdAt: now(),
		updatedAt: now(),
	},
	{
		id: 'task-seed-2',
		title: 'Đồng bộ dữ liệu localStorage',
		description: 'Lưu task sau khi thêm, sửa, xóa và kéo thả để không mất dữ liệu khi refresh.',
		deadline: toDate(1),
		priority: 'medium',
		tags: ['Storage', 'State'],
		status: 'doing',
		createdAt: now(),
		updatedAt: now(),
	},
	{
		id: 'task-seed-3',
		title: 'Viết báo cáo tiến độ',
		description: 'Tổng hợp các đầu việc đã hoàn thành và các vấn đề còn tồn đọng.',
		deadline: toDate(-1),
		priority: 'low',
		tags: ['Report'],
		status: 'done',
		createdAt: now(),
		updatedAt: now(),
	},
];

const hydrateTasks = () => {
	if (typeof window === 'undefined') {
		return seedTasks;
	}

	const stored = window.localStorage.getItem(STORAGE_KEY);
	if (!stored) {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTasks));
		return seedTasks;
	}

	try {
		const parsed = JSON.parse(stored) as TodoList.TaskItem[];
		if (!Array.isArray(parsed)) {
			return seedTasks;
		}
		return parsed;
	} catch {
		return seedTasks;
	}
};

export default () => {
	const [data, setData] = useState<TodoList.TaskItem[]>(() => hydrateTasks());

	useEffect(() => {
		setData(hydrateTasks());
	}, []);

	const persist = (updater: (current: TodoList.TaskItem[]) => TodoList.TaskItem[]) => {
		setData((current) => {
			const next = updater(current);
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			return next;
		});
	};

	const reloadTasks = () => {
		setData(hydrateTasks());
	};

	const addTask = (values: TodoList.TaskFormValues) => {
		const task: TodoList.TaskItem = {
			id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
			...values,
			status: 'todo',
			createdAt: now(),
			updatedAt: now(),
		};

		persist((current) => [task, ...current]);
	};

	const updateTask = (taskId: string, values: TodoList.TaskFormValues) => {
		persist((current) =>
			current.map((task) =>
				task.id === taskId
					? {
						...task,
						...values,
						updatedAt: now(),
					}
					: task,
			),
		);
	};

	const deleteTask = (taskId: string) => {
		persist((current) => current.filter((task) => task.id !== taskId));
	};

	const moveTask = (taskId: string, status: TodoList.TaskStatus) => {
		persist((current) =>
			current.map((task) =>
				task.id === taskId
					? {
						...task,
						status,
						updatedAt: now(),
					}
					: task,
			),
		);
	};

	return {
		data,
		setData,
		reloadTasks,
		addTask,
		updateTask,
		deleteTask,
		moveTask,
	};
};
