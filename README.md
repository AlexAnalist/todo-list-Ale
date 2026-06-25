# 💿 LISTA_DE_TAREAS_87'

Un dinámico, divertido y con personalidad software hecho con React para llevar el control de todas las cosas que tienes por hacer. El sistema cuenta con una interfaz inmersiva inspirada en terminales de comandos de estética retrofuturista.

---

## 🛠️ Tecnologías Utilizadas

El proyecto fue desarrollado bajo los lineamientos del Trabajo Práctico Final (TPF), utilizando un stack moderno, modular y escalable:

* **React (v18+)**: Librería principal para la construcción de la interfaz basada en componentes reutilizables y un flujo de estado unidireccional eficiente.
* **Vite**: Herramienta de construcción (*build tool*) de última generación que ofrece un entorno de desarrollo ultra rápido y empaquetado optimizado.
* **Bootstrap (v5)**: Framework de estilos CSS utilizado para estructurar el sistema de rejillas (*grid system*), diseño responsivo de alta disponibilidad y utilidades de espaciado.
* **FontAwesome**: Librería de vectores para los íconos lógicos de la interfaz (controles de estado, botones de acción y terminal).
* **CSS3 Personalizado (Custom Variables & Neon Glow)**: Estilos propios para lograr el efecto retroiluminado, sombras de neón dinámicas (`text-shadow`/`box-shadow`), fondos translúcidos con desenfoque (`backdrop-filter`) y animaciones personalizadas.

---

## ⚙️ Funcionamiento y Características Core

El dashboard centraliza la gestión de procesos mediante una arquitectura limpia y reactiva:

1.  **Entrada de Datos (Formulario Inteligente)**:
    * Inyección de tareas especificando título, descripción detallada, categoría (Trabajo, Universidad, Social, Personal) y fecha de vencimiento (`dueDate`).
    * Incluye una animación temática del salto al hiperespacio (`isJumping`) que bloquea temporalmente los controles mientras simula el procesamiento lógico del registro.

2.  **Monitor Lógico (Visualización y Acciones)**:
    * **Conmutación de Estado**: Marcado de tareas en tiempo real cambiando su estado de `ONLINE` a `COMPLETED`. Al completarse, se atenúa visualmente la fila y se aplica un efecto de tachado mediante clases dinámicas.
    * **Destrucción Lógica**: Eliminación física de registros del array mediante filtrado inmutable.

3.  **Pipeline de Filtros en Tiempo Real**:
    * **Filtro Operativo**: Segmentación instantánea entre tareas completadas e incompletas.
    * **Filtro por Categorías**: Clasificación instantánea según las etiquetas del sistema.
    * **Filtro Cronológico**: Cálculos matemáticos de fechas en JavaScript para segmentar actividades del último mes, últimos 6 meses o futuros vencimientos.

4.  **Persistencia del Sistema (LocalStorage)**:
    * Uso de Hooks de efecto (`useEffect`) coordinados para interceptar cualquier mutación en el listado maestro de tareas y guardarlo de forma transparente en el disco local del navegador (JSON String). Al recargar la página, un inicializador perezoso (*lazy initializer*) restaura la sesión del operador.

5.  **Modal Central de Inspección**:
    * Transferencia de IDs a través de *prop-drilling* inverso para abrir un panel flotante translúcido en el centro de la pantalla. Permite visualizar descripciones completas respetando los saltos de línea (`whiteSpace: 'pre-line'`).

---

## 🚀 Instalación y Despliegue Local

Para clonar y ejecutar este panel en tu entorno de desarrollo local, ejecuta los siguientes comandos en tu terminal:

```bash
# 1. Clonar el repositorio
git clone [https://github.com/AlexAnalist/todo-list-Ale.git](https://github.com/AlexAnalist/todo-list-Ale.git)

# 2. Ingresar al directorio del proyecto
cd todo-list-Ale

# 3. Instalar las dependencias de Node.js
npm install

# 4. Iniciar el servidor de desarrollo local
npm run dev
