import React, { useState } from 'react';

function TodoItem({ todo, todos, setTodos, setSelectedTodoId }) {

    const handleComplete = () => {
        if (!setTodos) return;
        setTodos(todos.map(item => item.id === todo.id ? { ...item, completed: !item.completed } : item));
    };

    const handleDelete = () => {
        if (!setTodos) return;
        setTodos(todos.filter(item => item.id !== todo.id));
    };

    return (
        <div className="d-flex flex-column retro-item mb-2" style={{ borderRadius: '4px', overflow: 'hidden' }}>
            <div className="d-flex justify-content-between align-items-center p-3">
                <div className="d-flex flex-column gap-2" style={{ maxWidth: '75%' }}>

                    {/* CAMBIO AQUÍ: Ahora llama a setSelectedTodoId para abrir el modal en el medio */}
                    <span
                        className={`fs-5 fw-bold ${todo.completed ? 'text-decoration-line-through text-secondary' : 'text-info'}`}
                        style={{
                            cursor: todo.text ? 'pointer' : 'default',
                            textShadow: todo.completed ? 'none' : '0 0 5px var(--neon-cyan)'
                        }}
                        onClick={() => todo.text && setSelectedTodoId(todo.id)} // <--- Modificado para abrir el Modal global
                        title={todo.text ? "Clic para ver descripción detallada" : ""}
                    >
                        {todo.title || todo.text} {todo.text && <small className="text-muted" style={{ fontSize: '0.7rem' }}>[+]</small>}
                    </span>

                    <div className="d-flex gap-2 align-items-center flex-wrap">
                        <span className="badge badge-cyber-cyan text-uppercase">
                            {todo.category}
                        </span>
                        <span className={`small fw-bold ${todo.completed ? 'text-danger' : 'text-info'}`} style={{ fontSize: '0.75rem' }}>
                            [{todo.completed ? 'STATUS: COMPLETED' : 'STATUS: ONLINE'}]
                        </span>
                        {todo.dueDate && (
                            <span className="badge badge-cyber-magenta small" style={{ fontSize: '0.75rem' }}>
                                [VNC: {todo.dueDate}]
                            </span>
                        )}
                    </div>
                </div>

                <div className="d-flex gap-2">
                    <button onClick={handleComplete} className="btn btn-outline-info btn-sm">
                        <i className={`fas ${todo.completed ? 'fa-undo' : 'fa-check'}`}></i>
                    </button>
                    <button onClick={handleDelete} className="btn btn-outline-danger btn-sm" style={{ borderColor: '#ff0055', color: '#ff0055' }}>
                        <i className="fas fa-trash"></i>
                    </button>
                </div>
            </div>

            {/* NOTA: Eliminamos el bloque inferior anterior {showDetail && ...} ya que la descripción ahora se renderiza en el modal de App.jsx */}
        </div>
    );
}

export default TodoItem;