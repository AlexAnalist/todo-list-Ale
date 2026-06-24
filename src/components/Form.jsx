import React, { useState } from 'react';

function Form({ todos, setTodos }) {
    const [inputText, setInputText] = useState('');
    const [category, setCategory] = useState('trabajo');
    const [dueDate, setDueDate] = useState('');
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newTodo = {
            id: crypto.randomUUID(),
            title: title, // <--- Guardamos el título
            text: inputText, // <--- Esta es la descripción detallada
            completed: false,
            category: category,
            createdAt: new Date().toISOString().split('T')[0],
            dueDate: dueDate || undefined
        };

        setTodos([...todos, newTodo]);
        setTitle('');
        setInputText('');
        setDueDate('');
    };

    return (
        <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">

            {/* 1. TÍTULO DE LA TAREA (Se verá en la lista) */}
            <div className="d-flex flex-column gap-2">
                <label className="text-muted small fw-bold">// TÍTULO_DE_ACTIVIDAD</label>
                <input
                    type="text"
                    className="form-control retro-input"
                    placeholder="Escribe el título rápido..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>


            {/* 1. Descripción (Arriba) */}
            <div className="d-flex flex-column gap-2">
                <label className="text-muted small fw-bold">// DESCRIPCIÓN_DE_ACTIVIDAD</label>
                <textarea
                    rows="4"
                    className="form-control retro-input"
                    placeholder="Escribe los parámetros de la nueva tarea aquí..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />
            </div>

            {/* 2. Categoría (Abajo de descripción) */}
            <div className="d-flex flex-column gap-2">
                <label className="text-muted small fw-bold">// CATEGORÍA</label>
                <select className="form-select retro-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="trabajo">💼 TRABAJO</option>
                    <option value="universidad">🎓 UNIVERSIDAD</option>
                    <option value="vida social">🎉 VIDA SOCIAL</option>
                </select>
            </div>

            {/* 3. Vencimiento (Abajo de categoría) */}
            <div className="d-flex flex-column gap-2">
                <label className="text-muted small fw-bold">// VENCIMIENTO</label>
                <input type="date" className="form-control retro-input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>

            {/* 4. Botón Inyectar (Al fondo) */}
            <button type="submit" className="btn btn-cyber w-100 mt-2">
                <i className="fas fa-bolt me-2"></i>INYECTAR_TAREA_AL_SISTEMA
            </button>
        </form>
    );
}

export default Form;