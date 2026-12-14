import { useTasks } from '../context/TaskContext';

function FavoriteButton({ taskId }) {
    const { isFavorite, toggleFavorite, addFavorite, removeFavorite } = useTasks();
    const favorite = isFavorite(taskId);
    const changeFavorite = toggleFavorite || (favorite ? () => removeFavorite(taskId) : () => addFavorite(taskId));
    return <button className={`icon-button favorite-button ${favorite ? 'selected' : ''}`} onClick={() => changeFavorite(taskId)} aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'} title={favorite ? 'Убрать из избранного' : 'В избранное'}>{favorite ? '★' : '☆'}</button>;
}

export default FavoriteButton;
