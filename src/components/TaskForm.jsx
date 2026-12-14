import { useState } from 'react';
import { useTasks } from '../context/TaskContext';

function TaskForm() {
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('Средний');

    function handleSubmit(event) {
        event.preventDefault();
        if (!title.trim()) return;
        addTask(title, priority);
        setTitle('');
        setPriority('Средний');
    }

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <label className="sr-only" htmlFor="new-task">Название задачи</label>
            <input id="new-task" type="text" placeholder="Например, подготовить проект" value={title} onChange={event => setTitle(event.target.value)} maxLength={120} />
            {title && <button className="clear-input" type="button" onClick={() => setTitle('')} aria-label="Очистить поле">×</button>}
            <label className="sr-only" htmlFor="task-priority">Приоритет</label>
            <select id="task-priority" value={priority} onChange={event => setPriority(event.target.value)}>
                <option value="Низкий">Низкий</option>
                <option value="Средний">Средний</option>
                <option value="Высокий">Высокий</option>
            </select>
            <button className="button button-primary add-button" type="submit" disabled={!title.trim()}>Добавить задачу</button>
        </form>
    );
}

export default TaskForm;
