import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Badge, Button, Card, Col, Empty, Popconfirm, Row, Tag, Typography } from 'antd';
import { DragDropContext, Draggable, Droppable, DropResult } from 'react-beautiful-dnd';
import { TASK_PRIORITY_META, TASK_STATUS_META } from '../types';
import { formatDeadline, isOverdueTask } from '../utils';

type Props = {
	tasks: TodoList.TaskItem[];
	onEdit: (task: TodoList.TaskItem) => void;
	onDelete: (taskId: string) => void;
	onMove: (taskId: string, status: TodoList.TaskStatus) => void;
};

const columns: TodoList.TaskStatus[] = ['todo', 'doing', 'done'];

const TaskKanbanBoard: React.FC<Props> = ({ tasks, onEdit, onDelete, onMove }) => {
	const handleDragEnd = (result: DropResult) => {
		if (!result.destination) {
			return;
		}

		if (result.destination.droppableId === result.source.droppableId) {
			return;
		}

		onMove(result.draggableId, result.destination.droppableId as TodoList.TaskStatus);
	};

	return (
		<DragDropContext onDragEnd={handleDragEnd}>
			<Row gutter={[16, 16]}>
				{columns.map((status) => {
					const statusTasks = tasks
						.filter((task) => task.status === status)
						.sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));

					const meta = TASK_STATUS_META[status];

					return (
						<Col xs={24} lg={8} key={status}>
							<Card className='kanban-column-card' title={<span style={{ color: meta.color }}>{meta.label}</span>}>
								<Droppable droppableId={status}>
									{(provided, snapshot) => (
										<div
											ref={provided.innerRef}
											className={`kanban-column ${snapshot.isDraggingOver ? 'kanban-column--active' : ''}`}
											{...provided.droppableProps}
										>
											{statusTasks.length ? (
												statusTasks.map((task, index) => {
													const overdue = isOverdueTask(task);
													const priorityMeta = TASK_PRIORITY_META[task.priority];

													return (
														<Draggable draggableId={task.id} index={index} key={task.id}>
															{(dragProvided) => (
																<div
																	ref={dragProvided.innerRef}
																	className='kanban-card'
																	{...dragProvided.draggableProps}
																	{...dragProvided.dragHandleProps}
																>
																	<div className='kanban-card__header'>
																		<Tag color={priorityMeta.color}>{priorityMeta.label}</Tag>
																		<Badge
																			status={overdue ? 'error' : 'processing'}
																			text={TASK_STATUS_META[task.status].label}
																		/>
																	</div>
																	<Typography.Title level={5} className='kanban-card__title'>
																		{task.title}
																	</Typography.Title>
																	<Typography.Paragraph className='kanban-card__description' ellipsis={{ rows: 3 }}>
																		{task.description}
																	</Typography.Paragraph>
																	<div className='kanban-card__meta'>
																		<span
																			className={
																				overdue
																					? 'kanban-card__deadline kanban-card__deadline--overdue'
																					: 'kanban-card__deadline'
																			}
																		>
																			Deadline: {formatDeadline(task.deadline)}
																		</span>
																		<div className='kanban-card__tags'>
																			{task.tags.map((tag) => (
																				<Tag key={tag}>{tag}</Tag>
																			))}
																		</div>
																	</div>
																	<div className='kanban-card__actions'>
																		<Button
																			icon={<EditOutlined />}
																			size='small'
																			type='link'
																			onClick={() => onEdit(task)}
																		>
																			Sửa
																		</Button>
																		<Popconfirm
																			title='Bạn có chắc muốn xóa task này không?'
																			okText='Xóa'
																			cancelText='Hủy'
																			onConfirm={() => onDelete(task.id)}
																		>
																			<Button icon={<DeleteOutlined />} size='small' type='link' danger>
																				Xóa
																			</Button>
																		</Popconfirm>
																	</div>
																</div>
															)}
														</Draggable>
													);
												})
											) : (
												<Empty description='Kéo task vào cột này' image={Empty.PRESENTED_IMAGE_SIMPLE} />
											)}
											{provided.placeholder}
										</div>
									)}
								</Droppable>
							</Card>
						</Col>
					);
				})}
			</Row>
		</DragDropContext>
	);
};

export default TaskKanbanBoard;
