declare module TodoList {
	export type TaskStatus = 'todo' | 'doing' | 'done';

	export type TaskPriority = 'high' | 'medium' | 'low';

	export interface TaskItem {
		id: string;
		title: string;
		description: string;
		deadline: string;
		priority: TaskPriority;
		tags: string[];
		status: TaskStatus;
		createdAt: string;
		updatedAt: string;
	}

	export interface TaskFormValues {
		title: string;
		description: string;
		deadline: string;
		priority: TaskPriority;
		tags: string[];
	}
}
