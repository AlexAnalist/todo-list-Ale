import React, { useState } from 'react';

/**
 * Componente Form 
 * Se encarga de la recolección, validación e inyección de nueevas tareas en el sistema
 * Propos que se reciben: 
 * todos: El listado actual de tareas almacenados en el estado global. 
 * setTodos: La función despachadora para actualizar la lista global de tareas. 
 */

function Form({ todos, setTodos }) {
    // --- Estados locales del form ---
    // Alamacena termporalmente el titulo string ingresado por el operador 
    const [title, setTitle] = useState('');
    // Almacena la descripción de la actividad
    const [inputText, setInputText] = useState('');
    // Almacena la categoria seleccionada (por defecto esta la categoria de universidad)
    const [category, setCategory] = useState('universidad');
    // Almacena la fecha limite de la tarea 
    const [dueDate, setDueDate] = useState('');

    // --- Estado de Interfaz 
    // Se usa para presentar la animación o no, se inciializa en FALSE, React no puede cambiar el valor de una variable haciendo isJUmping = true; por lo que se debe tener una funcion modificadora (setIsJUmping)
    const [isJumping, setIsJumping] = useState(false);

    /**
     * Controlador de Envio 
     * Intercepta los errores en el formulario 
     */

    const handleSubmit = (e) => {
        e.preventDefault(); //Cancela la recarga automatica 
        //vAlida que si el titulo esta vacio o solo contiene espacios, detiene el proceso. porque una tarea puede tener solo titulo, pero este debe ser valido 
        if (!title.trim()) return;

        // Se activa la animacion si paso la validacion anterior 
        setIsJumping(true);

        // Se espera el tiempo que dura la animacion (1.5 segundos) para inyectar los datos
        setTimeout(() => {
            // Estructura del objeto de datos con tipado estricto para la nueva tarea
            const newTodo = {
                id: crypto.randomUUID(), //genera yn identificador global
                title: title, //guarda el titulo validado 
                text: inputText, //guarda la descripcion ingresada
                completed: false, // por defecto, toda tarea nueva inicia ONLINE
                category: category, //se guarda la categoria seleccionada 
                createdAt: new Date().toISOString().split('T')[0], //captura la fecha de creacion del sistema
                dueDate: dueDate || undefined // Si no se asignó fecha, se define como undefined para no romper filtros
            };


            // Inyección al Estado Global: Copia las tareas existentes y anexa el nuevo objeto al final
            setTodos([...todos, newTodo]);

            // Secuencia de Limpieza: Restablece los inputs del formulario a su estado original
            setTitle('');
            setInputText('');
            setDueDate('');

            // Se apaga la animación
            setIsJumping(false);
        }, 1500); // Mismo tiempo que dura la animación en el CSS
    };

    return (
        <>
            {/* Capa de animacion */}
            {/* Evaluación de cortocircuito (&&): Si isJumping es true, el renderizador pinta la nave espacial */}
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

            {/* FORMULARIO PRINCIPAL DE ENTRADA */}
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

                {/* Descripción */}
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

                {/* Categoría */}
                <div className="d-flex flex-column gap-2">
                    <label className="text-muted small fw-bold">// CATEGORÍA</label>
                    <select className="form-select retro-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="trabajo">💼 TRABAJO</option>
                        <option value="universidad">🎓 UNIVERSIDAD</option>
                        <option value="vida social">🎉 VIDA SOCIAL</option>
                        <option value="personal">🧬 PERSONAL</option>
                    </select>
                </div>

                {/* Vencimiento */}
                <div className="d-flex flex-column gap-2">
                    <label className="text-muted small fw-bold">// VENCIMIENTO</label>
                    <input type="date" className="form-control retro-input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                </div>

                {/* Botón Inyectar */}
                {/* Al ser type="submit", pulsar este botón desencadena automáticamente la función handleSubmit */}
                <button type="submit" className="btn btn-cyber w-100 mt-2">
                    <i className="fas fa-bolt me-2"></i>INYECTAR_TAREA_AL_SISTEMA
                </button>
            </form>
        </>
    );
}

export default Form;