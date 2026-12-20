import { useCallback, useEffect, useState } from 'react';
import { Plus, ListTodo, CheckCircle, Clock } from 'lucide-react';

import api from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Loading from '../components/Loading';
import Notification from '../components/Notification';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all');

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load tasks.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const handleSaveTask = async (taskData) => {
        try {
            setSaving(true);
            setError('');

            if (editingTask) {
                const response = await api.put(
                    `/tasks/${editingTask._id}`,
                    taskData
                );

                setTasks((prev) =>
                    prev.map((task) =>
                        task._id === editingTask._id ? response.data : task
                    )
                );
            } else {
                const response = await api.post('/tasks', taskData);
                setTasks((prev) => [response.data, ...prev]);
            }

            setShowForm(false);
            setEditingTask(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save task.');
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await api.delete(`/tasks/${id}`);
            setTasks((prev) => prev.filter((task) => task._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete task.');
        }
    };

    const handleToggle = async (id) => {
        try {
            const response = await api.patch(`/tasks/${id}/complete`);

            setTasks((prev) =>
                prev.map((task) =>
                    task._id === id ? response.data : task
                )
            );
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update task.');
        }
    };

    const openNewTaskForm = () => {
        setEditingTask(null);
        setShowForm(true);
    };

    const filteredTasks = tasks.filter((task) => {
        if (filter === 'completed') return task.isCompleted;
        if (filter === 'pending') return !task.isCompleted;
        return true;
    });

    const completedCount = tasks.filter((task) => task.isCompleted).length;
    const pendingCount = tasks.length - completedCount;

    return (
        <main className="dashboard">
            <div className="dashboard-header">
                <div>
                    <h1>My Tasks</h1>
                    <p>Organize your work and stay productive.</p>
                </div>

                <button className="add-task-btn" onClick={openNewTaskForm}>
                    <Plus size={18} />
                    Add Task
                </button>
            </div>

            <Notification
                message={error}
                onClose={() => setError('')}
            />

            <div className="stats-grid">
                <div className="stat-card">
                    <ListTodo size={24} />
                    <div>
                        <h3>{tasks.length}</h3>
                        <p>Total Tasks</p>
                    </div>
                </div>

                <div className="stat-card">
                    <Clock size={24} />
                    <div>
                        <h3>{pendingCount}</h3>
                        <p>Pending</p>
                    </div>
                </div>

                <div className="stat-card">
                    <CheckCircle size={24} />
                    <div>
                        <h3>{completedCount}</h3>
                        <p>Completed</p>
                    </div>
                </div>
            </div>

            {showForm && (
                <div className="form-overlay">
                    <TaskForm
                        task={editingTask}
                        onSubmit={handleSaveTask}
                        onCancel={() => {
                            setShowForm(false);
                            setEditingTask(null);
                        }}
                        loading={saving}
                    />
                </div>
            )}

            <section className="tasks-section">
                <div className="tasks-header">
                    <h2>Your Tasks</h2>

                    <div className="filter-buttons">
                        <button
                            className={filter === 'all' ? 'active' : ''}
                            onClick={() => setFilter('all')}
                        >
                            All
                        </button>

                        <button
                            className={filter === 'pending' ? 'active' : ''}
                            onClick={() => setFilter('pending')}
                        >
                            Pending
                        </button>

                        <button
                            className={filter === 'completed' ? 'active' : ''}
                            onClick={() => setFilter('completed')}
                        >
                            Completed
                        </button>
                    </div>
                </div>

                {loading ? (
                    <Loading message="Loading your tasks..." />
                ) : filteredTasks.length === 0 ? (
                    <div className="empty-state">
                        <ListTodo size={42} />
                        <h3>No tasks found</h3>
                        <p>Create a task or change your filter.</p>
                    </div>
                ) : (
                    <div className="task-list">
                        {filteredTasks.map((task) => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onToggle={handleToggle}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
};

export default Dashboard;