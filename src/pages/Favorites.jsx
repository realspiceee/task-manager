import { useTasks } from '../context/TaskContext';
import TaskList from '../components/TaskList';

function Favorites() {
    const { tasks, favoriteTasks, hiddenTasks } = useTasks();
    const favorites = tasks.filter(task => favoriteTasks.includes(task.id) && !hiddenTasks.includes(task.id));
    return <main className="page-container"><div className="page-heading"><div><p className="eyebrow">ВАЖНОЕ</p><h1>Избранное</h1><p className="page-description">Задачи, к которым нужно вернуться.</p></div><div className="heading-count"><strong>{favorites.length}</strong><span>в избранном</span></div></div><TaskList tasks={favorites} emptyTitle="Избранное пусто" emptyText="Отмечайте задачи звёздочкой, чтобы быстро находить их здесь." /></main>;
}

export default Favorites;
