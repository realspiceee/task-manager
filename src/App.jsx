import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stats from './pages/Stats';
import Favorites from './pages/Favorites';
import Hidden from './pages/Hidden';
import { TaskProvider } from './context/TaskContext';

function App() {
    const [theme, setTheme] = useState(() => localStorage.getItem('taskmanager-theme') || 'light');

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem('taskmanager-theme', theme);
    }, [theme]);

    return (
        <TaskProvider>
            <div className="app-shell">
                <Navbar theme={theme} onToggleTheme={() => setTheme(current => current === 'light' ? 'dark' : 'light')} />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/stats" element={<Stats />} />
                        <Route path="/favorites" element={<Favorites />} />
                        <Route path="/hidden" element={<Hidden />} />
                    </Routes>
                    <footer className="app-footer">Task Manager <span>·</span> Учебный проект на React</footer>
                </main>
            </div>
        </TaskProvider>
    );
}

export default App;
