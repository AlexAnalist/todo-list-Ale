import React, { useState } from 'react';

function Form({ todos, setTodos }) {
    const [title, setTitle] = useState('');
    const [inputText, setInputText] = useState('');
    const [category, setCategory] = useState('trabajo');
    const [dueDate, setDueDate] = useState('');

    // 🚀 NUEVO ESTADO: Disparador del salto hiperespacial
    const [isJumping, setIsJumping] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        // 1. Activamos la animación de la nave
        setIsJumping(true);

        // 2. Esperamos a que termine el viaje (1.2 segundos) para inyectar los datos
        setTimeout(() => {
            const newTodo = {
                id: crypto.randomUUID(),
                title: title,
                text: inputText,
                completed: false,
                category: category,
                createdAt: new Date().toISOString().split('T')[0],
                dueDate: dueDate || undefined
            };

            setTodos([...todos, newTodo]);
            setTitle('');
            setInputText('');
            setDueDate('');

            // Apagamos la animación
            setIsJumping(false);
        }, 1200); // Mismo tiempo que dura la animación en el CSS
    };

    return (
        <>
            {/* CAPA DE ANIMACIÓN STAR WAR EN CÓDIGO PURO */}
            {isJumping && (
                <div className="hyperdrive-overlay">
                    <div className="space-ship">
                        <div className="text-center text-muted small mb-2" style={{ fontSize: '0.65rem', letterSpacing: '4px' }}>
                            LAUNCHING_DATA_CAPSULE
                        </div>
                        &lt; ▲ &gt;
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
                {/* 1. TÍTULO DE LA TAREA */}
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

                {/* 1. Descripción */}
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

                {/* 2. Categoría */}
                <div className="d-flex flex-column gap-2">
                    <label className="text-muted small fw-bold">// CATEGORÍA</label>
                    <select className="form-select retro-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="trabajo">💼 TRABAJO</option>
                        <option value="universidad">🎓 UNIVERSIDAD</option>
                        <option value="vida social">🎉 VIDA SOCIAL</option>
                        <option value="personal">🧬 PERSONAL</option>
                    </select>
                </div>

                {/* 3. Vencimiento */}
                <div className="d-flex flex-column gap-2">
                    <label className="text-muted small fw-bold">// VENCIMIENTO</label>
                    <input type="date" className="form-control retro-input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                </div>

                {/* 4. Botón Inyectar */}
                <button type="submit" className="btn btn-cyber w-100 mt-2">
                    <i className="fas fa-bolt me-2"></i>INYECTAR_TAREA_AL_SISTEMA
                </button>
            </form>
        </>
    );
}

export default Form;