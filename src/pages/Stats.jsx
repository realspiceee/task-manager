import { useTasks } from '../context/TaskContext';

function Stats() {
    const { tasks, hiddenTasks, favoriteTasks } = useTasks();
    const completed = tasks.filter(task => task.completed).length;
    const active = tasks.length - completed;
    const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
    const priorities = ['Высокий', 'Средний', 'Низкий'].map(name => ({ name, count: tasks.filter(task => task.priority === name && !task.completed).length }));

    return (
        <main className="page-container">
            <div className="page-heading"><div><p className="eyebrow">ОБЗОР</p><h1>Статистика</h1><p className="page-description">Текущий результат работы с задачами.</p></div></div>
            <div className="stats-grid">
                <article className="stat-card"><span className="stat-label">Всего задач</span><strong>{tasks.length}</strong><span className="stat-note">Все добавленные задачи</span></article>
                <article className="stat-card"><span className="stat-label">Активные</span><strong>{active}</strong><span className="stat-note">Ожидают выполнения</span></article>
                <article className="stat-card"><span className="stat-label">Выполненные</span><strong>{completed}</strong><span className="stat-note">Уже завершены</span></article>
                <article className="stat-card"><span className="stat-label">Избранное</span><strong>{favoriteTasks.filter(id => tasks.some(task => task.id === id)).length}</strong><span className="stat-note">Отмеченные задачи</span></article>
            </div>
            <section className="panel progress-panel"><div className="section-heading"><div><h2>Общий прогресс</h2><p>Доля выполненных задач</p></div><strong className="progress-value">{progress}%</strong></div><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div><div className="progress-footer"><span>{completed} выполнено</span><span>{active} осталось</span></div></section>
            <section className="panel priority-panel"><h2>Активные задачи по приоритету</h2><div className="priority-stats">{priorities.map(item => <div className="priority-stat" key={item.name}><span className={`priority-dot ${item.name === 'Высокий' ? 'high' : item.name === 'Низкий' ? 'low' : 'medium'}`} /><span>{item.name}</span><strong>{item.count}</strong></div>)}</div><p className="muted-note">Скрытых задач: {hiddenTasks.length}</p></section>
        </main>
    );
}

export default Stats;
