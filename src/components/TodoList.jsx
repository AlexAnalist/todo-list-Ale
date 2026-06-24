import React from 'react';
import TodoItem from './Todo';

function TodoList({ todos, setTodos, filteredTodos }) {
    if (filteredTodos.length === 0) {
        return <p className="text-center text-muted my-4">No se encontraron tareas con los filtros seleccionados.</p>;
    }

    return (
        <div className="list-group shadow-sm">
            {filteredTodos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    todos={todos}
                    setTodos={setTodos}
                />
            ))}
        </div>
    );
}

export default TodoList;