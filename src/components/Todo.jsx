import React, { useState } from 'react';

/**
 * Componente TodoItem
 * Representa una fila individual para una tarea especifica
 * Props recibidas> 
 * - todo: El objetivo de la tarea actual que contiene id, title, text, completed, category y duedate. 
 * - todos: El array global con todas las tareas existentes. 
 * - serTodos: Funci[on despachadora global para modificar el array de tareas en App.jsx
 * - setSelectedTodoId: FUncion despachadora que define que tarea ha sido seleccionada para abrir el modal central.
 */

function TodoItem({ todo, todos, setTodos, setSelectedTodoId }) {

    /**
     * Controlador de Completado (handleComplete)
     * Opera el estado de la propiedad 'completed' de la tarea actual entre true y false.
     */
    const handleComplete = () => {
        // Validación de seguridad por si la función inyectora no fue transferida correctamente
        if (!setTodos) return;

        // Mapea la lista global: busca el elemento cuyo id coincida con el de este componente,
        // crea una copia de sus propiedades (...item) e invierte el booleano 'completed'.
        // Los demás elementos permanecen intactos.
        setTodos(todos.map(item => item.id === todo.id ? { ...item, completed: !item.completed } : item));
    };



    /**
     * Controlador de Eliminación (handleDelete)
     * Remueve la tarea actual del estado global de la aplicación.
     */
    const handleDelete = () => {
        // Validación de seguridad por si la función inyectora no fue transferida correctamente
        if (!setTodos) return;
        // Filtra la lista global de tareas: genera un nuevo array que retiene todos los elementos 
        // EXCEPTO aquel cuyo id coincide con el id de este componente, destruyéndolo de la vista.
        setTodos(todos.filter(item => item.id !== todo.id));
    };

    return (
        /* CONTENEDOR PRINCIPAL DE LA TARJETA */
        /* d-flex flex-column configura el bloque para soportar layouts flexibles. Si la tarea está completada, */
        /* la opacidad se hereda y se reduce en los estilos CSS globales (.completed) */
        <div className="d-flex flex-column retro-item mb-2" style={{ borderRadius: '4px', overflow: 'hidden' }}>
            <div className="d-flex justify-content-between align-items-center p-3">
                <div className="d-flex flex-column gap-2" style={{ maxWidth: '75%' }}>

                    {/* INTERRUPTOR DE INSPECCIÓN (Título clickable) */}
                    {/* Al hacer clic en el título, si existe una descripción (todo.text), se despacha su ID al estado global */}
                    {/* abriendo el modal de detalles en el centro de la pantalla. */}
                    <span
                        className={`fs-5 fw-bold ${todo.completed ? 'text-decoration-line-through text-secondary' : 'text-info'}`}
                        style={{
                            // Si tiene descripción, el cursor cambia a mano/pointer indicando que es interactivo
                            cursor: todo.text ? 'pointer' : 'default',
                            textShadow: todo.completed ? 'none' : '0 0 5px var(--neon-cyan)'
                        }}
                        onClick={() => todo.text && setSelectedTodoId(todo.id)} // <--- Modificado para abrir el Modal global
                        title={todo.text ? "Clic para ver descripción detallada" : ""}
                    >

                        {/* Renderizado condicional del título: Si no tiene un título corto asignado, usa el texto de la descripción */}
                        {todo.title || todo.text} {todo.text && <small className="text-muted" style={{ fontSize: '0.7rem' }}>[+]</small>}
                        {/* Indicador visual [+] de que hay datos ocultos para inspeccionar en el modal central */}

                    </span>

                    {/* BLOQUE DE INDICADORES */}
                    <div className="d-flex gap-2 align-items-center flex-wrap">
                        {/* Indicador de Categoría (Trabajo, Universidad, Vida Social o Personal) */}
                        <span className="badge badge-cyber-cyan text-uppercase">
                            {todo.category}
                        </span>
                        {/* Indicador de Estado Lógico en tiempo real (ONLINE o COMPLETED) */}
                        <span className={`small fw-bold ${todo.completed ? 'text-danger' : 'text-info'}`} style={{ fontSize: '0.75rem' }}>
                            [{todo.completed ? 'STATUS: COMPLETED' : 'STATUS: ONLINE'}]
                        </span>
                        {/* Indicador Cronológico: Solo se renderiza en pantalla si se especificó una fecha de vencimiento */}
                        {todo.dueDate && (
                            <span className="badge badge-cyber-magenta small" style={{ fontSize: '0.75rem' }}>
                                [VNC: {todo.dueDate}]
                            </span>
                        )}
                    </div>
                </div>

                {/* SUB-PANEL DERECHO: PANEL DE ACCIONES */}
                <div className="d-flex gap-2">
                    {/* Cambia dinámicamente el icono de un check a un ícono de retorno (fa-undo) si ya se completó */}
                    <button onClick={handleComplete} className="btn btn-outline-info btn-sm">
                        <i className={`fas ${todo.completed ? 'fa-undo' : 'fa-check'}`}></i>
                    </button>
                    {/* Aplica el color magenta vibrante e icono de basurero para alertar la acción crítica */}
                    <button onClick={handleDelete} className="btn btn-outline-danger btn-sm" style={{ borderColor: '#ff0055', color: '#ff0055' }}>
                        <i className="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TodoItem;