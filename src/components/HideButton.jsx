
import { useTasks } from "../context/TaskContext";

function HideButton({ taskId }) {
    const { hideTask, unhideTask, isHidden } = useTasks();

    const hidden = isHidden(taskId);

    function handleClick() {
        if (hidden) {
            unhideTask(taskId);
        } else {
            hideTask(taskId);
        }
    }

    return (
        <button onClick={handleClick}>
            {hidden ? 'Вернуть' : 'Скрыть'}
        </button>
    );
}

export default HideButton;
