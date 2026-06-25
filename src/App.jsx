import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import TodoList from './components/TodoList';


function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [statusFilter, setStatusFilter] = useState('todas');
  const [categoryFilter, setCategoryFilter] = useState('todas');
  const [timeFilter, setTimeFilter] = useState('todas');
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [selectedTodoId, setSelectedTodoId] = useState(null);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    let result = [...todos];

    if (statusFilter === 'completadas') result = result.filter(t => t.completed);
    if (statusFilter === 'incompletas') result = result.filter(t => !t.completed);

    if (categoryFilter !== 'todas') result = result.filter(t => t.category === categoryFilter);

    const ahora = new Date();
    if (timeFilter === 'ultimo-mes') {
      const unMesAtras = new Date();
      unMesAtras.setMonth(ahora.getMonth() - 1);
      result = result.filter(t => new Date(t.createdAt) >= unMesAtras);
    } else if (timeFilter === 'ultimos-6-meses') {
      const seisMesesAtras = new Date();
      seisMesesAtras.setMonth(ahora.getMonth() - 6);
      result = result.filter(t => new Date(t.createdAt) >= seisMesesAtras);
    } else if (timeFilter === 'futuros-vencimientos') {
      result = result.filter(t => t.dueDate && new Date(t.dueDate) >= ahora);
    }

    setFilteredTodos(result);
  }, [todos, statusFilter, categoryFilter, timeFilter]);

  // Pequeñas métricas para el Dashboard
  const totalTareas = filteredTodos.length;
  const completadas = filteredTodos.filter(t => t.completed).length;

  // Buscamos la tarea activa para sacar su título y descripción
  const activeTodo = todos.find(t => t.id === selectedTodoId);

  return (
    <>


      <div className="container-fluid px-5 py-4 position-relative">
        <h1 className="text-center mb-5 fw-bold neon-text text-uppercase tracking-wider">
          // SYSTEM_TODO_DASHBOARD_v1.0
        </h1>

        {/* CONTENEDOR PRINCIPAL EN DOS COLUMNAS */}
        <div className="row g-4">
          <div className="col-md-6">
            <div className="retro-panel h-100">
              <h3 className="neon-text mb-4"><i className="fas fa-terminal me-2"></i>ENTRADA_DE_DATOS</h3>
              <Form todos={todos} setTodos={setTodos} />
            </div>
          </div>

          <div className="col-md-6">
            <div className="retro-panel retro-panel-magenta h-100">
              <h3 className="neon-text-magenta mb-4"><i className="fas fa-chart-bar me-2"></i>MONITOR_LOGICO</h3>
              <TodoList
                todos={todos}
                setTodos={setTodos}
                filteredTodos={filteredTodos}
                totalTareas={totalTareas}
                completadas={completadas}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                timeFilter={timeFilter}
                setTimeFilter={setTimeFilter}
                setSelectedTodoId={setSelectedTodoId} // Pasado correctamente
              />
            </div>
          </div>
        </div>

        {/* MODAL / TOAST CYBERPUNK (Se activa si hay una tarea seleccionada) */}
        {activeTodo && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(4px)',
              zIndex: 1050
            }}
          >
            <div className="retro-panel p-4 text-center" style={{ maxWidth: '500px', width: '90%', borderColor: 'var(--neon-cyan)' }}>
              <h3 className="neon-text mb-4">// DETALLES_DE_LA_TAREA //</h3>

              <div className="text-start mb-4">
                <div className="text-cyan small mb-2" style={{ color: 'var(--neon-cyan)', fontSize: '0.75rem' }}>
                  // TÍTULO:
                </div>
                <p className="fs-5 fw-bold text-white mb-3">{activeTodo.title || activeTodo.text}</p>

                <div className="text-cyan small mb-2" style={{ color: 'var(--neon-cyan)', fontSize: '0.75rem' }}>
                  // DESCRIPCIÓN_COMPLETA_SISTEMA:
                </div>
                <p className="text-muted small" style={{ whiteSpace: 'pre-line' }}>
                  {activeTodo.text || "No se registró descripción adicional para esta actividad."}
                </p>
              </div>

              {/* BOTÓN CERRAR ESTILO TERMINAL */}
              <button
                onClick={() => setSelectedTodoId(null)}
                className="btn btn-outline-info w-100 d-flex justify-content-between align-items-center px-4 py-2"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                <span>[&lt;]</span>
                <span className="fw-bold tracking-wider">CERRAR</span>
                <span>X</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;