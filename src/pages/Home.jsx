import { useMemo, useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';

function Home() {
    const { tasks, hiddenTasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('newest');

    const visibleTasks = useMemo(() => {
        const result = tasks.filter(task => {
            const isVisible = !hiddenTasks.includes(task.id);
            const matchesFilter = filter === 'all' || (filter === 'active' && !task.completed) || (filter === 'completed' && task.completed);
            return isVisible && matchesFilter && task.title.toLowerCase().includes(search.trim().toLowerCase());
        });
        return [...result].sort((a, b) => {
            if (sort === 'priority') return ({ Высокий: 0, Средний: 1, Низкий: 2 }[a.priority] ?? 1) - ({ Высокий: 0, Средний: 1, Низкий: 2 }[b.priority] ?? 1);
            if (sort === 'alphabet') return a.title.localeCompare(b.title, 'ru');
            if (sort === 'oldest') return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        });
    }, [tasks, hiddenTasks, filter, search, sort]);

    const activeCount = tasks.filter(task => !task.completed && !hiddenTasks.includes(task.id)).length;
    const completedCount = tasks.filter(task => task.completed && !hiddenTasks.includes(task.id)).length;

    return (
        <main className="page-container">
            <div className="page-heading">
                <div><p className="eyebrow">ПЛАНИРОВАНИЕ</p><h1>Мои задачи</h1><p className="page-description">Все дела в одном месте.</p></div>
                <div className="heading-count"><strong>{activeCount}</strong><span>активных задач</span></div>
            </div>
            <section className="panel create-panel"><h2>Новая задача</h2><TaskForm /></section>
            <section className="task-section">
                <div className="section-heading"><div><h2>Список задач</h2><p>{completedCount} выполнено · {activeCount} осталось</p></div></div>
                <div className="list-toolbar">
                    <div className="filter-tabs" aria-label="Фильтр задач">
                        {[['all', 'Все'], ['active', 'Активные'], ['completed', 'Выполненные']].map(([value, label]) => <button key={value} className={filter === value ? 'filter-tab active' : 'filter-tab'} onClick={() => setFilter(value)}>{label}</button>)}
                    </div>
                    <div className="list-controls">
                        <label className="search-field"><span>⌕</span><input type="search" placeholder="Поиск задач" value={search} onChange={event => setSearch(event.target.value)} /><button type="button" onClick={() => setSearch('')} aria-label="Очистить поиск" hidden={!search}>×</button></label>
                        <label className="sort-field"><span>Сортировка</span><select value={sort} onChange={event => setSort(event.target.value)}><option value="newest">Сначала новые</option><option value="oldest">Сначала старые</option><option value="priority">По приоритету</option><option value="alphabet">По алфавиту</option></select></label>
                    </div>
                </div>
                <TaskList tasks={visibleTasks} emptyTitle={search ? 'Ничего не найдено' : 'Список пока пуст'} emptyText={search ? 'Попробуйте изменить поисковый запрос.' : 'Добавьте первую задачу с помощью формы выше.'} />
            </section>
        </main>
    );
}

export default Home;
