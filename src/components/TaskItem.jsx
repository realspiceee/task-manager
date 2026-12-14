import { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import FavoriteButton from './FavoriteButton';
import HideButton from './HideButton';

function TaskItem({ task }) {
    const { deleteTask, toggleTask, updateTask } = useTasks();
    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    useEffect(() => setNewTitle(task.title), [task.title]);

    function saveTask(event) {
        event.preventDefault();
        if (!newTitle.trim()) return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }

    const priorityClass = task.priority === 'Высокий' ? 'high' : task.priority === 'Низкий' ? 'low' : 'medium';

    return (
        <article className={`task-card ${task.completed ? 'is-completed' : ''}`}>
            <button className={`task-check ${task.completed ? 'checked' : ''}`} onClick={() => toggleTask(task.id)} aria-label={task.completed ? 'Отметить активной' : 'Отметить выполненной'}>
                {task.completed ? '✓' : ''}
            </button>
            <div className="task-main">
                {isEditing ? (
                    <form className="edit-form" onSubmit={saveTask}>
                        <input autoFocus value={newTitle} onChange={event => setNewTitle(event.target.value)} maxLength={120} aria-label="Название задачи" />
                        <button className="button button-primary button-small" type="submit" disabled={!newTitle.trim()}>Сохранить</button>
                        <button className="button button-quiet button-small" type="button" onClick={() => { setNewTitle(task.title); setIsEditing(false); }}>Отмена</button>
                    </form>
                ) : (
                    <>
                        <p className="task-title">{task.title}</p>
                        <div className="task-meta">
                            <span className={`priority-badge ${priorityClass}`}>{task.priority}</span>
                            {task.createdAt && <span className="task-date">{new Date(task.createdAt).toLocaleDateString('ru-RU')}</span>}
                            {task.completed && <span className="completed-label">Выполнено</span>}
                        </div>
                    </>
                )}
            </div>
            {!isEditing && (
                <div className="task-actions">
                    <FavoriteButton taskId={task.id} />
                    <HideButton taskId={task.id} />
                    <button className="icon-button" onClick={() => setIsEditing(true)} aria-label="Редактировать задачу" title="Редактировать">✎</button>
                    <button className="icon-button delete-button" onClick={() => deleteTask(task.id)} aria-label="Удалить задачу" title="Удалить">×</button>
                </div>
            )}
        </article>
    );
}

export default TaskItem;
