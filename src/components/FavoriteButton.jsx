
import { useTasks } from "../context/TaskContext";

function FavoriteButton({ taskId }) {
    const { addFavorite, removeFavorite, isFavorite } = useTasks();

    const favorite = isFavorite(taskId);

    function handleClick() {
        if (favorite) {
            removeFavorite(taskId);
        } else {
            addFavorite(taskId);
        }
    }

    return (
        <button onClick={handleClick}>
            {favorite ? '★ Убрать из избранного' : '☆ В избранное'}
        </button>
    );
}

export default FavoriteButton;
