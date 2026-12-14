import { NavLink } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

const links = [
    { to: '/', label: 'Мои задачи', icon: '▦', end: true },
    { to: '/favorites', label: 'Избранное', icon: '☆' },
    { to: '/hidden', label: 'Скрытые', icon: '⌑' },
    { to: '/stats', label: 'Статистика', icon: '▥' },
];

function Navbar({ theme, onToggleTheme }) {
    const { tasks, favoriteTasks, hiddenTasks } = useTasks();
    const counts = {
        '/': tasks.filter(task => !hiddenTasks.includes(task.id) && !task.completed).length,
        '/favorites': favoriteTasks.filter(id => tasks.some(task => task.id === id) && !hiddenTasks.includes(id)).length,
        '/hidden': hiddenTasks.filter(id => tasks.some(task => task.id === id)).length,
    };

    return (
        <aside className="sidebar">
            <NavLink to="/" className="brand" aria-label="Task Manager — главная">
                <span className="brand-mark">t.</span>
                <span className="brand-name">task<span>mate</span></span>
            </NavLink>

            <div className="sidebar-caption">РАБОЧЕЕ ПРОСТРАНСТВО</div>
            <nav className="nav-links" aria-label="Основная навигация">
                {links.map(link => (
                    <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        <span className="nav-icon">{link.icon}</span>
                        <span>{link.label}</span>
                        {counts[link.to] !== undefined && <span className="nav-count">{counts[link.to]}</span>}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-bottom">
                <div className="sidebar-note">
                    <span className="note-mark">✦</span>
                    <strong>Небольшими шагами</strong>
                    <p>Порядок в задачах помогает сосредоточиться на главном.</p>
                </div>
                <button className="theme-toggle" type="button" onClick={onToggleTheme}>
                    <span className="theme-icon">{theme === 'light' ? '☾' : '☀'}</span>
                    <span>{theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}</span>
                    <span className={`theme-switch ${theme === 'dark' ? 'is-on' : ''}`}><i /></span>
                </button>
                <div className="sidebar-version">TASKMATE <span>·</span> 1.0</div>
            </div>
        </aside>
    );
}

export default Navbar;
