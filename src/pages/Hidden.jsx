import { useTasks } from '../context/TaskContext';
import TaskList from '../components/TaskList';

function Hidden() {
    const { tasks, hiddenTasks } = useTasks();
    const hidden = tasks.filter(task => hiddenTasks.includes(task.id));
    return <main className="page-container"><div className="page-heading"><div><p className="eyebrow">АРХИВ</p><h1>Скрытые задачи</h1><p className="page-description">Задачи, убранные из основного списка.</p></div><div className="heading-count"><strong>{hidden.length}</strong><span>скрыто</span></div></div><TaskList tasks={hidden} emptyTitle="Скрытых задач нет" emptyText="Скрытые задачи будут отображаться на этой странице." /></main>;
}

export default Hidden;
