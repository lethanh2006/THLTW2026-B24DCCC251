import moment from 'moment';

export const formatDeadline = (deadline: string) => moment(deadline).format('DD/MM/YYYY');

export const isOverdueTask = (task: TodoList.TaskItem) =>
	task.status !== 'done' && moment(task.deadline, 'YYYY-MM-DD').endOf('day').isBefore(moment());

export const getTaskStats = (tasks: TodoList.TaskItem[]) => ({
	total: tasks.length,
	completed: tasks.filter((task) => task.status === 'done').length,
	overdue: tasks.filter(isOverdueTask).length,
	doing: tasks.filter((task) => task.status === 'doing').length,
});

export const sortByDeadline = (left: TodoList.TaskItem, right: TodoList.TaskItem) =>
	moment(left.deadline, 'YYYY-MM-DD').valueOf() - moment(right.deadline, 'YYYY-MM-DD').valueOf();
