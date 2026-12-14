import { createContext, useContext, useEffect, useState } from 'react';

const TaskContext = createContext(null);

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => readStorage('tasks', []));
    const [favoriteTasks, setFavoriteTasks] = useState(() => readStorage('favoriteTasks', []));
    const [hiddenTasks, setHiddenTasks] = useState(() => readStorage('hiddenTasks', []));

    useEffect(() => localStorage.setItem('tasks', JSON.stringify(tasks)), [tasks]);
    useEffect(() => localStorage.setItem('favoriteTasks', JSON.stringify(favoriteTasks)), [favoriteTasks]);
    useEffect(() => localStorage.setItem('hiddenTasks', JSON.stringify(hiddenTasks)), [hiddenTasks]);

    function addTask(title, priority) {
        const newTask = {
            id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
            title: title.trim(),
            priority,
            completed: false,
            createdAt: new Date().toISOString(),
        };
        setTasks(previous => [...previous, newTask]);
    }

    function deleteTask(id) {
        setTasks(previous => previous.filter(task => task.id !== id));
        setFavoriteTasks(previous => previous.filter(taskId => taskId !== id));
        setHiddenTasks(previous => previous.filter(taskId => taskId !== id));
    }

    function toggleTask(id) {
        setTasks(previous => previous.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
    }

    function updateTask(id, newTitle) {
        const title = newTitle.trim();
        if (!title) return;
        setTasks(previous => previous.map(task => task.id === id ? { ...task, title } : task));
    }

    function toggleFavorite(id) {
        setFavoriteTasks(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
    }

    function toggleHidden(id) {
        setHiddenTasks(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
    }

    const value = {
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        updateTask,
        favoriteTasks,
        toggleFavorite,
        addFavorite: id => setFavoriteTasks(previous => previous.includes(id) ? previous : [...previous, id]),
        removeFavorite: id => setFavoriteTasks(previous => previous.filter(item => item !== id)),
        isFavorite: id => favoriteTasks.includes(id),
        hiddenTasks,
        toggleHidden,
        hideTask: id => setHiddenTasks(previous => previous.includes(id) ? previous : [...previous, id]),
        unhideTask: id => setHiddenTasks(previous => previous.filter(item => item !== id)),
        isHidden: id => hiddenTasks.includes(id),
    };

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
    const context = useContext(TaskContext);
    if (!context) throw new Error('useTasks должен использоваться внутри TaskProvider');
    return context;
}
