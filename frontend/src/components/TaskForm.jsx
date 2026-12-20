import { useEffect, useState } from 'react';

const TaskForm = ({ task, onSubmit, onCancel, loading }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');

    useEffect(() => {
        if (task) {
            setTitle(task.title || '');
            setDescription(task.description || '');
            setDueDate(
                task.dueDate
                    ? new Date(task.dueDate).toISOString().split('T')[0]
                    : ''
            );
        } else {
            setTitle('');
            setDescription('');
            setDueDate('');
        }
    }, [task]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            dueDate: dueDate || null
        });
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>

            <label>Task Title</label>
            <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <label>Description</label>
            <textarea
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
            />

            <label>Due Date</label>
            <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
            />

            <div className="form-actions">
                <button type="button" onClick={onCancel} className="cancel-btn">
                    Cancel
                </button>

                <button type="submit" disabled={loading}>
                    {loading
                        ? 'Saving...'
                        : task
                            ? 'Update Task'
                            : 'Create Task'}
                </button>
            </div>
        </form>
    );
};

export default TaskForm;