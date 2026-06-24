import React from 'react';

function TodoItem({ todo, todos, setTodos }) {

    const handleComplete = () => {
        setTodos(todos.map(item => item.id === todo.id ? { ...item, completed: !item.completed } : item));
    };

    const handleDelete = () => {
        setTodos(todos.filter(item => item.id !== todo.id));
    };

    const getBadgeColor = (cat) => {
        if (cat === 'trabajo') return 'border-info text-info';
        if (cat === 'universidad') return 'border-warning text-warning';
        return 'border-danger text-danger';
    };

    return (
        <div className={`list-group-item retro-item d-flex justify-content-between align-items-center p-3 ${todo.completed ? 'completed' : ''}`}>
            <div className="d-flex flex-column gap-2" style={{ maxWidth: '75%' }}>
                {/* Texto con saltos de línea soportados por el textarea */}
                <span className={`fs-5 ${todo.completed ? 'text-decoration-line-through text-success' : ''}`} style={{ whiteSpace: 'pre-line' }}>
                    {todo.text}
                </span>

                <div className="d-flex gap-2 align-items-center flex-wrap">
                    <span className={`badge bg-transparent border ${getBadgeColor(todo.category)} text-uppercase`}>
                        {todo.category}
                    </span>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                        [INS: {todo.createdAt}]
                    </span>
                    {todo.dueDate && (
                        <span className="text-danger small" style={{ fontSize: '0.75rem' }}>
                            [VNC: {todo.dueDate}]
                        </span>
                    )}
                </div>
            </div>

            <div className="d-flex gap-2">
                <button onClick={handleComplete} className={`btn btn-sm ${todo.completed ? 'btn-outline-secondary' : 'btn-outline-success'}`}>
                    <i className={`fas ${todo.completed ? 'fa-undo' : 'fa-check'}`}></i>
                </button>
                <button onClick={handleDelete} className="btn btn-outline-danger btn-sm">
                    <i className="fas fa-trash"></i>
                </button>
            </div>
        </div>
    );
}

export default TodoItem;