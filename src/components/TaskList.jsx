import TaskItem from './TaskItem';

function TaskList({ tasks, emptyTitle = 'Задач пока нет', emptyText = 'Добавьте новую задачу или измените параметры поиска.' }) {
    if (tasks.length === 0) {
        return <div className="empty-state"><span className="empty-icon">✓</span><h3>{emptyTitle}</h3><p>{emptyText}</p></div>;
    }
    return <div className="task-list">{tasks.map(task => <TaskItem key={task.id} task={task} />)}</div>;
}

export default TaskList;
