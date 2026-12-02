import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";

function Favorites() {
    const { tasks, favoriteTasks, hiddenTasks } = useTasks();

    const favorites = tasks.filter(task =>
        favoriteTasks.includes(task.id) &&
        !hiddenTasks.includes(task.id)
    );

    return (
        <main className="container">
            <h1>Избранные задачи</h1>

            {favorites.length === 0 ? (
                <p>В избранном пока нет задач</p>
            ) : (
                <TaskList tasks={favorites} />
            )}
        </main>
    );
}

export default Favorites;
