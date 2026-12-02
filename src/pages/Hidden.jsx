
import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";

function Hidden() {
    const { tasks, hiddenTasks } = useTasks();

    const hidden = tasks.filter(task =>
        hiddenTasks.includes(task.id)
    );

    return (
        <main className="container">
            <h1>Скрытые задачи</h1>

            {hidden.length === 0 ? (
                <p>Скрытых задач пока нет</p>
            ) : (
                <TaskList tasks={hidden} />
            )}
        </main>
    );
}

export default Hidden;
