import type { ExerciseItem } from '@/types/fitness';
import { Descriptions, Modal, Tag } from 'antd';

interface ExerciseDetailModalProps {
	visible: boolean;
	onCancel: () => void;
	item?: ExerciseItem;
}

const getDifficultyColor = (difficulty: ExerciseItem['difficulty']) => {
	if (difficulty === 'Dễ') {
		return 'green';
	}
	if (difficulty === 'Trung bình') {
		return 'gold';
	}
	return 'red';
};

const ExerciseDetailModal: React.FC<ExerciseDetailModalProps> = ({ visible, onCancel, item }) => {
	return (
		<Modal visible={visible} title='Chi tiết bài tập' footer={null} onCancel={onCancel}>
			{item ? (
				<Descriptions column={1} bordered>
					<Descriptions.Item label='Tên bài tập'>{item.name}</Descriptions.Item>
					<Descriptions.Item label='Nhóm cơ'>{item.muscleGroup}</Descriptions.Item>
					<Descriptions.Item label='Mức độ'>
						<Tag color={getDifficultyColor(item.difficulty)}>{item.difficulty}</Tag>
					</Descriptions.Item>
					<Descriptions.Item label='Mô tả'>{item.description}</Descriptions.Item>
					<Descriptions.Item label='Hướng dẫn'>{item.instructions}</Descriptions.Item>
					<Descriptions.Item label='Calo đốt trung bình/giờ'>{item.caloriesPerHour} kcal</Descriptions.Item>
				</Descriptions>
			) : null}
		</Modal>
	);
};

export default ExerciseDetailModal;
