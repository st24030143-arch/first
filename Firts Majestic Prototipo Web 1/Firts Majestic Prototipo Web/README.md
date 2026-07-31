# Contractor Management System - First Majestic Silver Corp

Un sistema web empresarial completo, moderno, responsivo y escalable diseñado para la administración centralizada de empresas contratistas, contratos, vigencias, expediente digital PDF, seguros de riesgo minero, certificaciones STPS DC-3, control de accesos a mina/planta, alertas automáticas e integración nativa con **Google Gemini AI Assistant**.

---

## 🏛️ Características Principales del Sistema

1. **Dashboard Ejecutivo & Mapa Operativo Minero**:
   - Tarjetas de KPIs en tiempo real (Empresas activas, contratos por vencer/vencidos, seguros vencidos, DC-3 pendientes, accesos denegados).
   - 5 Gráficas interactiva mediante **Chart.js** (Empresas por categoría, Montos contractuales por mes, Estado de expedientes digitales, Vigencia de pólizas).
   - Mapa interactivo de unidades mineras (_San Dimas_, _Santa Elena_, _La Encantada_, _San Martín_, _Del Toro_) con métricas en vivo.

2. **Categorización Oficial de Contratistas**:
   - _Operación Minera y Exploración_ (Perforación a diamante, Desarrollo minero, Fortificación y soporte, Explosivos)
   - _Mantenimiento Mecánico y Eléctrico_ (Pailería, Soldadura, Equipo pesado, Alta tensión)
   - _Logística_ (Transporte de mineral/concentrado, Reactivos químicos)
   - _Seguridad y Medio Ambiente_ (Seguridad privada, Consultoría ambiental, Médicos, Ambulancias)
   - _Servicios Generales_ (Comedores industriales, Transporte de personal, Limpieza, Lavandería, Hotelería)

3. **Tablero Kanban & Contratos Mineros**:
   - Cálculo automático de días restantes de vigencia.
   - Vista dual: Tabla estructurada vs Tablero Kanban interactivo por estatus (_Activo_, _Por Vencer_, _En Renovación_, _Vencido_).
   - Visor modal de documentos PDF adjuntos.

4. **Expediente Digital PDF & Drag and Drop**:
   - Gestor de carga masiva y arrastrar/soltar para INE, RFC, Acta Constitutiva, Opinión SAT (32-D), Pólizas de Seguro, Certificados DC-3.
   - Semáforo automático de caducidad.

5. **Asistente de Inteligencia Artificial Google Gemini ("Asistente IA")**:
   - Chat flotante interactivo con acceso en tiempo real al contexto de la base de datos.
   - Inferencia en lenguaje natural para consultar contratos por vencer, riesgos operativos, resumen de empresas, detección de duplicados y generación de reportes ejecutivos.

6. **Control de Accesos a Mina & Validador Rápido**:
   - Registro de intentos de ingreso a garita.
   - Validador en tiempo real por CURP/RFC con evaluación automática de bloqueos, pólizas vencidas y constancias DC-3 STPS.

7. **Carga Masiva Excel / CSV**:
   - Importador masivo con vista previa de registros y validación de campos.
   - Descarga directa de plantilla oficial.

8. **Control de Acceso Basado en Roles (RBAC)**:
   - _Administrador_, _Supervisor_, _Recursos Humanos_, _Seguridad Industrial_, _Consulta_.
   - Selector directo de rol en la barra superior.

9. **Exportación de Reportes**:
   - Generador cliente de reportes en Excel (.CSV) y PDF imprimible para todos los módulos.

10. **Seguridad y Auditoría**:
    - Bitácora inalterable con usuario, fecha, hora, IP, módulo, acción y payload.
    - Protección contra SQL Injection, XSS y filtrado de datos.

---

## 📁 Estructura del Proyecto

```
Firts Majestic Prototipo Web/
├── index.html                    # Punto de entrada principal (SPA)
├── css/
│   └── styles.css                # Sistema de Diseño Enterprise (Azure/SAP Dark & Light)
├── js/
│   ├── app.js                    # Controlador de Rutas y Wireup de la Aplicación
│   ├── store.js                  # Central Reactive Store & LocalStorage Data Engine
│   ├── auth.js                   # Módulo de Autenticación y Permisos RBAC
│   ├── gemini.js                 # Motor de Integración con Google Gemini API
│   ├── export.js                 # Generador de Exportaciones en PDF y Excel
│   ├── notifications.js          # Centro de Notificaciones y Simulador de Correos
│   └── components/
│       ├── Navbar.js             # Barra Superior con Buscador Global Instantáneo (Ctrl+K)
│       ├── Sidebar.js            # Menú de Navegación Lateral
│       ├── Dashboard.js          # Dashboard Ejecutivo con Gráficos Chart.js y Mapa Minero
│       ├── Contractors.js        # CRUD Empresas Contratistas con Expediente Tabulado
│       ├── Contracts.js          # CRUD Contratos y Tablero Kanban
│       ├── Documents.js          # Expediente Digital PDF con Drag & Drop
│       ├── Insurance.js          # Pólizas de Seguro y Coberturas de Riesgo
│       ├── Personnel.js          # Personal Contratista y Cursos DC-3 STPS
│       ├── AccessControl.js      # Validador Rápido de Ingreso a Garita (QR/CURP)
│       ├── Calendar.js           # Calendario Interactivo de Vencimientos
│       ├── BulkUpload.js         # Carga Masiva de Datos desde Excel/CSV
│       ├── Audit.js              # Bitácora de Auditoría de Sistema
│       └── AiAssistantModal.js   # Chat Flotante Asistente IA Gemini
├── server/
│   ├── index.js                  # Servidor REST API Node.js / Express
│   ├── package.json              # Manifiesto de dependencias Backend
│   └── .env.example              # Plantilla de variables de entorno (Port, Supabase, Gemini)
├── db/
│   ├── schema.sql                # Script DDL PostgreSQL / Supabase
│   └── seed.sql                  # Script con datos semilla iniciales
└── README.md                     # Manual de Ejecución y Arquitectura
```

---

## 🚀 Instrucciones de Ejecución

### Opción 1: Aplicación Web Standalone (Recomendado - Sin Instalación)

La aplicación web se ejecuta nativamente en cualquier navegador moderno sin requerir dependencias de servidor:

1. Simplemente abre el archivo `index.html` en tu navegador de preferencia (Chrome, Edge, Firefox, Safari).
2. O utiliza un servidor HTTP rápido de Python ejecutando en la raíz del proyecto:
   ```bash
   python -m http.server 8000
   ```
3. Abre tu navegador en `http://localhost:8000`.

### Opción 2: Ejecución del Backend REST API Node.js & Supabase

Si deseas ejecutar el servidor API backend complementario con Node.js:

1. Entra a la carpeta `server`:
   ```bash
   cd server
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Copia el archivo `.env.example` a `.env` y configura tu API Key de Gemini:
   ```env
   GEMINI_API_KEY=tu_api_key_de_google_gemini
   ```
4. Inicia el servidor backend:
   ```bash
   npm start
   ```
   El servidor responderá en `http://localhost:5000/api/health`.

### Opción 3: Despliegue en Base de Datos Supabase (PostgreSQL)

1. Ingresa a tu panel de control en [Supabase](https://supabase.com/).
2. Ve al **SQL Editor**.
3. Copia y ejecuta el contenido de `db/schema.sql` para crear todas las tablas, llaves foráneas, índices y políticas RLS.
4. Opcionalmente ejecuta `db/seed.sql` para poblar la base de datos con información semilla de First Majestic Silver Corp.

---

## 🤖 Integración del Asistente IA Google Gemini

- Haz clic en el botón flotante **"Asistente IA"** ubicado en la esquina inferior derecha.
- Puedes ingresar tu propia **API Key de Google Gemini** en el código o utilizar el motor de inferencia con contexto de la base de datos en tiempo real.
- Pruebas rápidas recomendadas en el chat:
  - _"¿Qué contratos vencen este mes?"_
  - _"¿Qué empresas tienen documentos pendientes?"_
  - _"Muéstrame las empresas con seguros vencidos."_
  - _"Genera un reporte ejecutivo de riesgos."_

---

## 🔐 Credenciales y Roles Demo

El sistema permite cambiar de rol en tiempo real desde el selector en la barra superior:

- **Administrador**: Control total sobre el sistema, CRUD de todos los módulos y bitácora.
- **Supervisor**: Edición de contratos, seguros y validación de accesos.
- **Recursos Humanos**: Control de personal contratista y certificaciones DC-3.
- **Seguridad Industrial**: Monitoreo de normatividad NOM-023-STPS, permisos SEDENA y garitas.
- **Consulta**: Acceso de lectura y reporte ejecutivo.

---

_Desarrollado para First Majestic Silver Corp | Contractor Management System v1.0 Enterprise_
