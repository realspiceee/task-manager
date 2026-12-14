import { useTasks } from '../context/TaskContext';

function HideButton({ taskId }) {
    const { isHidden, toggleHidden, hideTask, unhideTask } = useTasks();
    const hidden = isHidden(taskId);
    function handleClick() {
        if (toggleHidden) toggleHidden(taskId);
        else if (hidden) unhideTask(taskId);
        else hideTask(taskId);
    }
    return <button className="icon-button" onClick={handleClick} aria-label={hidden ? 'Вернуть задачу' : 'Скрыть задачу'} title={hidden ? 'Вернуть' : 'Скрыть'}>{hidden ? '↶' : '⌑'}</button>;
}

export default HideButton;
