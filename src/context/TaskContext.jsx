
import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });

    const [favoriteTasks, setFavoriteTasks] = useState(() => {
        const saved = localStorage.getItem('favoriteTasks');
        return saved ? JSON.parse(saved) : [];
    });

    const [hiddenTasks, setHiddenTasks] = useState(() => {
        const saved = localStorage.getItem('hiddenTasks');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem(
            'favoriteTasks',
            JSON.stringify(favoriteTasks)
        );
    }, [favoriteTasks]);

    useEffect(() => {
        localStorage.setItem(
            'hiddenTasks',
            JSON.stringify(hiddenTasks)
        );
    }, [hiddenTasks]);

    function addTask(title, priority) {
        const newTask = {
            id: Date.now(),
            title,
            priority,
            completed: false
        };

        setTasks(prev => [...prev, newTask]);
    }

    function deleteTask(id) {
        setTasks(prev => prev.filter(task => task.id !== id));
        removeFavorite(id);
        unhideTask(id);
    }

    function toggleTask(id) {
        setTasks(prev => prev.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    }

    function updateTask(id, newTitle) {
        setTasks(prev => prev.map(task =>
            task.id === id
                ? { ...task, title: newTitle }
                : task
        ));
    }


    function addFavorite(id) {
        setFavoriteTasks(prev =>
            prev.includes(id) ? prev : [...prev, id]
        );
    }

    function removeFavorite(id) {
        setFavoriteTasks(prev =>
            prev.filter(favoriteId => favoriteId !== id)
        );
    }

    function isFavorite(id) {
        return favoriteTasks.includes(id);
    }


    function hideTask(id) {
        setHiddenTasks(prev =>
            prev.includes(id) ? prev : [...prev, id]
        );
    }

    function unhideTask(id) {
        setHiddenTasks(prev =>
            prev.filter(hiddenId => hiddenId !== id)
        );
    }

    function isHidden(id) {
        return hiddenTasks.includes(id);
    }

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                deleteTask,
                toggleTask,
                updateTask,

                favoriteTasks,
                addFavorite,
                removeFavorite,
                isFavorite,

                hiddenTasks,
                hideTask,
                unhideTask,
                isHidden
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}
