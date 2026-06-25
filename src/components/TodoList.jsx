import React from 'react';
import TodoItem from './Todo';

function TodoList({
    todos, setTodos, filteredTodos,
    totalTareas, completadas,
    statusFilter, setStatusFilter,
    categoryFilter, setCategoryFilter,
    timeFilter, setTimeFilter, setSelectedTodoId
}) {
    return (
        <div className="d-flex flex-column gap-4">

            {/* SECCIÓN SUPERIOR DEL MONITOR (Filtros distribuidos Izquierda / Derecha) */}
            <div className="row g-3 border-bottom border-secondary pb-3">
                {/* Izquierda: Selectores de Filtros */}
                <div className="col-8 d-flex flex-column gap-2">
                    <label className="text-muted small fw-bold">// PARÁMETROS_DE_FILTRADO</label>
                    <select className="form-select form-select-sm retro-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="todas">🔄 ESTADO: TODAS</option>
                        <option value="completadas">✅ ESTADO: COMPLETADAS</option>
                        <option value="incompletas">❌ ESTADO: INCOMPLETAS</option>
                    </select>

                    <select className="form-select form-select-sm retro-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                        <option value="todas">📁 CATEGORÍA: TODAS</option>
                        <option value="trabajo">💼 CATEGORÍA: TRABAJO</option>
                        <option value="universidad">🎓 CATEGORÍA: UNIVERSIDAD</option>
                        <option value="vida social">🎉 CATEGORÍA: VIDA SOCIAL</option>
                        <option value="personal">🧬 PERSONAL</option>
                    </select>

                    <select className="form-select form-select-sm retro-select" value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)}>
                        <option value="todas">📅 TIEMPO: TODO EL HISTORIAL</option>
                        <option value="ultimo-mes">📅 TIEMPO: ÚLTIMO MES</option>
                        <option value="ultimos-6-meses">📅 TIEMPO: ÚLTIMOS 6 MESES</option>
                        <option value="futuros-vencimientos">⏳ TIEMPO: PRÓXIMOS VENCIMIENTOS</option>
                    </select>
                </div>

                {/* Derecha: Métricas rápidas del Dashboard */}
                <div className="col-4 d-flex flex-column justify-content-between">
                    <div className="p-2 border border-secondary bg-black text-center rounded mb-2">
                        <div className="text-muted small" style={{ fontSize: '0.7rem' }}>VISTA_ACTUAL</div>
                        <div className="fw-bold text-info fs-5">{totalTareas}</div>
                    </div>
                    <div className="p-2 border border-secondary bg-black text-center rounded">
                        <div className="text-muted small" style={{ fontSize: '0.7rem' }}>COMPLETADAS</div>
                        <div className="fw-bold text-success fs-5">{completadas}</div>
                    </div>
                </div>
            </div>

            {/* SECCIÓN INFERIOR: Lista de tareas hacia abajo */}
            <div className="list-group">
                {filteredTodos.length === 0 ? (
                    <p className="text-center text-muted my-3">// NO_DATA_FOUND_WITH_CURRENT_FILTERS</p>
                ) : (
                    filteredTodos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            todos={todos}
                            setTodos={setTodos} /* <--- ¡AGREGA ESTA LÍNEA DE AQUÍ! */
                            setSelectedTodoId={setSelectedTodoId}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default TodoList;