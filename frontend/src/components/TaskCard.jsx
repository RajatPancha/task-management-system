import { Calendar, CheckCircle, Circle, Pencil, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
    return (
        <div className={`task-card ${task.isCompleted ? 'completed' : ''}`}>
            <div className="task-card-header">
                <button
                    className="complete-btn"
                    onClick={() => onToggle(task._id)}
                    title="Toggle completion"
                >
                    {task.isCompleted
                        ? <CheckCircle size={22} />
                        : <Circle size={22} />}
                </button>

                <div className="task-content">
                    <h3>{task.title}</h3>
                    {task.description && <p>{task.description}</p>}

                    {task.dueDate && (
                        <span className="task-date">
                            <Calendar size={14} />
                            {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                    )}
                </div>
            </div>

            <div className="task-actions">
                <button onClick={() => onEdit(task)} title="Edit task">
                    <Pencil size={17} />
                </button>

                <button
                    onClick={() => onDelete(task._id)}
                    title="Delete task"
                    className="delete-btn"
                >
                    <Trash2 size={17} />
                </button>
            </div>
        </div>
    );
};

export default TaskCard;