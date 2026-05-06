import { Button, Card, Space, Tabs } from 'antd';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';
import TaskFormModal from './components/TaskFormModal';
import TaskKanbanBoard from './components/TaskKanbanBoard';
import TaskTable from './components/TaskTable';
import './index.less';

const TodoList: React.FC = () => {
	const { data, addTask, updateTask, deleteTask, moveTask } = useModel('todolist');
	const [visible, setVisible] = useState(false);
	const [editingTask, setEditingTask] = useState<TodoList.TaskItem | undefined>();

	const boardTasks = useMemo(() => data, [data]);

	const openCreateModal = () => {
		setEditingTask(undefined);
		setVisible(true);
	};

	const openEditModal = (task: TodoList.TaskItem) => {
		setEditingTask(task);
		setVisible(true);
	};

	return (
		<div className='task-board-page'>
			<Card className='task-board-page__shell' bordered={false}>
				<div className='task-board-page__header'>
					<div>
						<div className='task-board-page__eyebrow'>Task manager</div>
						<h1 className='task-board-page__title'>Kanban board và danh sách task</h1>
						<p className='task-board-page__description'>
							Kéo thả task giữa 3 cột, tìm kiếm trong bảng và chỉnh sửa nhanh bằng modal form.
						</p>
					</div>
					<Space>
						<Button onClick={openCreateModal} type='primary'>
							Thêm task
						</Button>
					</Space>
				</div>

				<Tabs defaultActiveKey='kanban' animated={false}>
					<Tabs.TabPane tab='Kanban Board' key='kanban'>
						<TaskKanbanBoard tasks={boardTasks} onDelete={deleteTask} onEdit={openEditModal} onMove={moveTask} />
					</Tabs.TabPane>
					<Tabs.TabPane tab='Danh sách task' key='table'>
						<TaskTable tasks={data} onDelete={deleteTask} onEdit={openEditModal} />
					</Tabs.TabPane>
				</Tabs>
			</Card>

			<TaskFormModal
				editingTask={editingTask}
				visible={visible}
				onCancel={() => setVisible(false)}
				onSubmit={(values) => {
					if (editingTask) {
						updateTask(editingTask.id, values);
					} else {
						addTask(values);
					}
					setVisible(false);
					setEditingTask(undefined);
				}}
			/>
		</div>
	);
};
export default TodoList;
