import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import TodoList from './components/TodoList';

/**
 * Componente Principal App
 * Centraliza el estado de la aplicación, administra los filtros lógicos,
 * la persistencia en el almacenamiento local (LocalStorage) y coordina
 * los componentes del formulario, la lista y el modal de inspección.
 */

function App() {

  // Listado Maestro de Tareas: Se inicializa mediante una función de evaluación perezosa (lazy initializer).
  // Busca si existen datos previos guardados en el navegador; si los encuentra, los transforma de string a objeto,
  // de lo contrario, inicializa el sistema con un array vacío [].
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // Filtro de Estado Lógico: Determina qué tareas mostrar (todas, completadas o incompletas)
  const [statusFilter, setStatusFilter] = useState('todas');

  // Filtro de Categoría de Trabajo: Segmenta las tareas según sus etiquetas (trabajo, universidad, etc.)
  const [categoryFilter, setCategoryFilter] = useState('todas');

  // Filtro Temporal: Controla la visualización según tiempos de creación o vencimiento
  const [timeFilter, setTimeFilter] = useState('todas');

  // Array de Renderizado Filtrado: Guarda el subconjunto resultante de aplicar los filtros sobre el array maestro 'todos'
  const [filteredTodos, setFilteredTodos] = useState([]);

  // ID de Inspección: Almacena el ID único de la tarea seleccionada por el operador para abrir el panel de detalles (Modal)
  const [selectedTodoId, setSelectedTodoId] = useState(null);


  /**
   * Persistencia (En LocalStorage)
   * Cada vez que el array maestro 'todos' sufre una mutación (creación, cambio de completado o eliminación),
   * este hook intercepta el cambio y sobrescribe los datos en formato JSON String en el disco del navegador.
   */

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); // Matriz de dependencias: se dispara únicamente cuando 'todos' cambia

  /**
   * Motor de Filtrado en Tiempo Real 
   * Se ejecuta de manera automática cada vez que cambia el array maestro de tareas o cualquiera de los tres criterios de filtrado.
   */
  useEffect(() => {
    // Se genera una copia superficial del array original para realizar operaciones puras sin mutar la fuente primaria
    let result = [...todos];

    // 1. Filtrado por Estado Operativo
    if (statusFilter === 'completadas') result = result.filter(t => t.completed);
    if (statusFilter === 'incompletas') result = result.filter(t => !t.completed);

    // 2. Filtrado por Categoría de Sistema
    if (categoryFilter !== 'todas') result = result.filter(t => t.category === categoryFilter);

    // 3. Filtrado por Parámetros Temporales 
    const ahora = new Date();
    if (timeFilter === 'ultimo-mes') {
      const unMesAtras = new Date();
      unMesAtras.setMonth(ahora.getMonth() - 1); // Resta un mes calendario a la fecha actual
      result = result.filter(t => new Date(t.createdAt) >= unMesAtras);
    } else if (timeFilter === 'ultimos-6-meses') {
      const seisMesesAtras = new Date();
      seisMesesAtras.setMonth(ahora.getMonth() - 6); // Resta seis meses calendario a la fecha actual
      result = result.filter(t => new Date(t.createdAt) >= seisMesesAtras);
    } else if (timeFilter === 'futuros-vencimientos') {
      // Retiene únicamente las tareas pendientes cuya fecha límite (dueDate) sea mayor o igual al día de hoy
      result = result.filter(t => t.dueDate && new Date(t.dueDate) >= ahora);
    }

    // Envia el array final procesado al estado de renderizado
    setFilteredTodos(result);
  }, [todos, statusFilter, categoryFilter, timeFilter]);

  // métricas para el Dashboard
  const totalTareas = filteredTodos.length;
  const completadas = filteredTodos.filter(t => t.completed).length;

  // Se busca la tarea para ver su descripción
  const activeTodo = todos.find(t => t.id === selectedTodoId);

  // --- ARQUITECTURA DE RENDERIZADO (Virtual DOM) ---
  return (
    <>


      <div className="container-fluid px-5 py-4 position-relative">
        <h1 className="text-center mb-5 fw-bold neon-text text-uppercase tracking-wider">
          LISTA_DE_TAREAS_87'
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
                setSelectedTodoId={setSelectedTodoId}
              />
            </div>
          </div>
        </div>

        {/*TOAST (Se activa si hay una tarea seleccionada) */}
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
              <h3 className="neon-text mb-4">DETALLES_DE_LA_TAREA </h3>

              <div className="text-start mb-4">
                <div className="text-cyan small mb-2" style={{ color: 'var(--neon-cyan)', fontSize: '0.75rem' }}>
                  // TÍTULO:
                </div>
                <p className="fs-5 fw-bold text-white mb-3">{activeTodo.title || activeTodo.text}</p>

                <div className="text-cyan small mb-2" style={{ color: 'var(--neon-cyan)', fontSize: '0.75rem' }}>
                  // DESCRIPCIÓN:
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