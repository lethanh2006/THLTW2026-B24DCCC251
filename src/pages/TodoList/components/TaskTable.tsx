import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Input, Popconfirm, Select, Space, Table, Tag } from 'antd';
import { useMemo, useState } from 'react';
import { TASK_PRIORITY_META, TASK_STATUS_META } from '../types';
import { formatDeadline, isOverdueTask, sortByDeadline } from '../utils';

type Props = {
	tasks: TodoList.TaskItem[];
	onEdit: (task: TodoList.TaskItem) => void;
	onDelete: (taskId: string) => void;
};

const statusOptions = Object.entries(TASK_STATUS_META).map(([value, meta]) => ({ value, label: meta.label }));

const TaskTable: React.FC<Props> = ({ tasks, onEdit, onDelete }) => {
	const [keyword, setKeyword] = useState('');
	const [status, setStatus] = useState<TodoList.TaskStatus | 'all'>('all');

	const filteredTasks = useMemo(() => {
		const lowerKeyword = keyword.trim().toLowerCase();

		return [...tasks]
			.filter((task) => (status === 'all' ? true : task.status === status))
			.filter((task) =>
				lowerKeyword
					? `${task.title} ${task.description} ${task.tags.join(' ')}`.toLowerCase().includes(lowerKeyword)
					: true,
			)
			.sort(sortByDeadline);
	}, [keyword, status, tasks]);

	return (
		<div className='task-table-panel'>
			<Space wrap className='task-table-panel__filters'>
				<Input.Search
					allowClear
					placeholder='Tìm theo tên task'
					value={keyword}
					onChange={(event) => setKeyword(event.target.value)}
					onSearch={setKeyword}
					style={{ width: 280 }}
				/>
				<Select
					options={[{ value: 'all', label: 'Tất cả trạng thái' }, ...statusOptions]}
					style={{ width: 200 }}
					value={status}
					onChange={setStatus}
				/>
			</Space>
			<Table<TodoList.TaskItem>
				dataSource={filteredTasks}
				pagination={{ pageSize: 8 }}
				rowKey='id'
				columns={[
					{
						title: 'Tên task',
						dataIndex: 'title',
						key: 'title',
						render: (_value, record) => (
							<div>
								<div className='task-table-panel__task-title'>{record.title}</div>
								<div className='task-table-panel__task-description'>{record.description}</div>
							</div>
						),
					},
					{
						title: 'Deadline',
						dataIndex: 'deadline',
						key: 'deadline',
						sorter: (left, right) => sortByDeadline(left, right),
						render: (_value, record) => (
							<Tag color={isOverdueTask(record) ? 'red' : 'blue'}>{formatDeadline(record.deadline)}</Tag>
						),
					},
					{
						title: 'Ưu tiên',
						dataIndex: 'priority',
						key: 'priority',
						render: (value: TodoList.TaskPriority) => (
							<Tag color={TASK_PRIORITY_META[value].color}>{TASK_PRIORITY_META[value].label}</Tag>
						),
					},
					{
						title: 'Tag',
						dataIndex: 'tags',
						key: 'tags',
						render: (value: string[]) => (
							<Space wrap size={[0, 6]}>
								{value.map((tag) => (
									<Tag key={tag}>{tag}</Tag>
								))}
							</Space>
						),
					},
					{
						title: 'Trạng thái',
						dataIndex: 'status',
						key: 'status',
						render: (value: TodoList.TaskStatus) => (
							<Tag color={TASK_STATUS_META[value].color}>{TASK_STATUS_META[value].label}</Tag>
						),
					},
					{
						title: 'Thao tác',
						key: 'actions',
						width: 160,
						render: (_value, record) => (
							<Space>
								<Button icon={<EditOutlined />} size='small' type='link' onClick={() => onEdit(record)}>
									Sửa
								</Button>
								<Popconfirm
									title='Bạn có muốn xóa task này không?'
									okText='Xóa'
									cancelText='Hủy'
									onConfirm={() => onDelete(record.id)}
								>
									<Button icon={<DeleteOutlined />} danger size='small' type='link'>
										Xóa
									</Button>
								</Popconfirm>
							</Space>
						),
					},
				]}
			/>
		</div>
	);
};

export default TaskTable;
