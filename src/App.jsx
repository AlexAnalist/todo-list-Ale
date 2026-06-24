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

  return (
    <div className="container-fluid px-5 py-4">
      <h1 className="text-center mb-5 fw-bold neon-text text-uppercase tracking-wider">
        // SYSTEM_TODO_DASHBOARD_v1.0
      </h1>

      {/* Sistema de dos mitades */}
      <div className="row g-4">

        {/* MITAD IZQUIERDA: Formulario grande y controles */}
        <div className="col-md-6">
          <div className="retro-panel">
            <h3 className="neon-text mb-4"><i className="fas fa-terminal me-2"></i>ENTRADA_DE_DATOS</h3>
            <Form
              todos={todos}
              setTodos={setTodos}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              timeFilter={timeFilter}
              setTimeFilter={setTimeFilter}
            />
          </div>
        </div>

        {/* MITAD DERECHA: Dashboard y Lista de Tareas */}
        <div className="col-md-6">
          <div className="retro-panel retro-panel-magenta h-100">
            <h3 className="neon-text-magenta mb-4"><i className="fas fa-chart-bar me-2"></i>MONITOR_LOGICO</h3>

            {/* MINI DASHBOARD INDICADORES */}
            <div className="row g-2 mb-4 text-center">
              <div className="col-6">
                <div className="p-2 border border-secondary bg-dark rounded">
                  <div className="small text-muted">VISTA_ACTUAL</div>
                  <div className="fs-4 fw-bold text-info">{totalTareas}</div>
                </div>
              </div>
              <div className="col-6">
                <div className="p-2 border border-secondary bg-dark rounded">
                  <div className="small text-muted">COMPLETADAS</div>
                  <div className="fs-4 fw-bold text-success">{completadas}</div>
                </div>
              </div>
            </div>

            <TodoList
              todos={todos}
              setTodos={setTodos}
              filteredTodos={filteredTodos}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;