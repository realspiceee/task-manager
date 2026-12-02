
import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from '../components/TaskList';

import { useTasks } from "../context/TaskContext";

function Home() {
    const { tasks, hiddenTasks } = useTasks();

    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    // Исключаем скрытые задачи из общего списка
    const visibleTasks = tasks.filter(task =>
        !hiddenTasks.includes(task.id)
    );

    const filteredTasks = visibleTasks.filter(task => {
        const matchesFilter =
            filter === 'all' ||
            (filter === 'active' && !task.completed) ||
            (filter === 'completed' && task.completed);

        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    return (
        <main className="container">
            <h1>Мои задачи</h1>

            <TaskForm />

            <input
                className="search"
                type="text"
                placeholder="Поиск задач..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="filters">
                <button onClick={() => setFilter('all')}>
                    Все
                </button>

                <button onClick={() => setFilter('active')}>
                    Активные
                </button>

                <button onClick={() => setFilter('completed')}>
                    Выполненные
                </button>
            </div>

            <TaskList tasks={filteredTasks} />
        </main>
    );
}

export default Home;
