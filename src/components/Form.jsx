import React, { useState } from 'react';

function Form({
    todos, setTodos,
    statusFilter, setStatusFilter,
    categoryFilter, setCategoryFilter,
    timeFilter, setTimeFilter
}) {
    const [inputText, setInputText] = useState('');
    const [category, setCategory] = useState('trabajo');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newTodo = {
            id: crypto.randomUUID(),
            text: inputText,
            completed: false,
            category: category,
            createdAt: new Date().toISOString().split('T')[0],
            dueDate: dueDate || undefined
        };

        setTodos([...todos, newTodo]);
        setInputText('');
        setDueDate('');
    };

    return (
        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">

            {/* CUADRO DE TEXTO GRANDE PARA LA TAREA */}
            <div>
                <label className="form-label text-muted small fw-bold">// DESCRIPCIÓN_DE_ACTIVIDAD</label>
                <textarea
                    rows="4"
                    className="form-control retro-input"
                    placeholder="Escribe los parámetros de la nueva tarea aquí..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />
            </div>

            <div className="row g-2">
                <div className="col-6">
                    <label className="form-label text-muted small fw-bold">// CATEGORÍA</label>
                    <select className="form-select retro-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="trabajo">💼 TRABAJO</option>
                        <option value="universidad">🎓 UNIVERSIDAD</option>
                        <option value="vida social">🎉 VIDA SOCIAL</option>
                    </select>
                </div>

                <div className="col-6">
                    <label className="form-label text-muted small fw-bold">// VENCIMIENTO</label>
                    <input type="date" className="form-control retro-input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                </div>
            </div>

            <button type="submit" className="btn btn-cyber w-100 my-2">
                <i className="fas fa-bolt me-2"></i>INYECTAR_TAREA_AL_SISTEMA
            </button>

            <legend className="text-muted small pt-2 border-top border-secondary">// FILTROS_DE_SISTEMA</legend>

            <div className="d-flex flex-column gap-2">
                <div>
                    <select className="form-select form-select-sm retro-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="todas">🔄 ESTADO: TODAS</option>
                        <option value="completadas">✅ ESTADO: COMPLETADAS</option>
                        <option value="incompletas">❌ ESTADO: INCOMPLETAS</option>
                    </select>
                </div>

                <div>
                    <select className="form-select form-select-sm retro-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                        <option value="todas">📁 CATEGORÍA: TODAS</option>
                        <option value="trabajo">💼 CATEGORÍA: TRABAJO</option>
                        <option value="universidad">🎓 CATEGORÍA: UNIVERSIDAD</option>
                        <option value="vida social">🎉 CATEGORÍA: VIDA SOCIAL</option>
                    </select>
                </div>

                <div>
                    <select className="form-select form-select-sm retro-select" value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)}>
                        <option value="todas">📅 TIEMPO: TODO EL HISTORIAL</option>
                        <option value="ultimo-mes">📅 TIEMPO: ÚLTIMO MES</option>
                        <option value="ultimos-6-meses">📅 TIEMPO: ÚLTIMOS 6 MESES</option>
                        <option value="futuros-vencimientos">⏳ TIEMPO: PRÓXIMOS VENCIMIENTOS</option>
                    </select>
                </div>
            </div>
        </form>
    );
}

export default Form;