# UNIBECAS

**Plataforma digital para centralizar el acceso a becas y programas de educación superior en Cartagena, Bolívar.**

---

## Descripción del Proyecto

**UNIBECAS** es una plataforma digital diseñada para facilitar el acceso a información sobre becas, ayudas económicas y programas de educación superior dirigidos a jóvenes de Cartagena de Indias, Bolívar.

El proyecto surge ante las dificultades que enfrentan muchos bachilleres, especialmente aquellos provenientes de sectores vulnerables, para encontrar oportunidades que les permitan continuar sus estudios universitarios o tecnológicos. 

Actualmente, la información sobre becas y programas educativos se encuentra fragmentada en diferentes páginas web, instituciones y redes sociales, lo que dificulta conocer requisitos, fechas de inscripción y procedimientos de postulación. **UNIBECAS** reúne toda esta información en un solo lugar, ofreciendo una plataforma accesible, organizada y fácil de utilizar.

---

## Objetivo General

Desarrollar una plataforma digital que centralice la información sobre becas y programas de educación superior en Cartagena, facilitando a los jóvenes el acceso a oportunidades educativas y contribuyendo a la reducción de las barreras informativas que dificultan la continuidad de sus estudios.

---

## Funcionalidades Principales

* **Consulta de becas:** Visualizar oportunidades de becas y ayudas económicas disponibles.
* **Información de programas educativos:** Conocer alternativas de formación universitaria y tecnológica.
* **Requisitos de postulación:** Consultar las condiciones necesarias para aplicar a cada oportunidad.
* **Fechas importantes:** Identificar los plazos y las fechas límite de inscripción.
* **Orientación al estudiante:** Facilitar la comprensión de los pasos necesarios para postularse.
* **Acceso centralizado:** Consultar diferentes oportunidades educativas desde un mismo lugar.

---

## Público Objetivo

UNIBECAS está dirigido principalmente a:
* Jóvenes egresados de bachillerato en Cartagena de Indias.
* Estudiantes de instituciones educativas públicas.
* Jóvenes pertenecientes a los estratos socioeconómicos 1, 2 y 3.
* Personas interesadas en acceder a becas, ayudas económicas y programas de educación superior.

---

## Requerimientos de Negocio

* Centralizar la información sobre oportunidades educativas.
* Reducir el tiempo dedicado a buscar información en diferentes sitios web.
* Facilitar la identificación de requisitos y fechas de inscripción.
* Promover el conocimiento de alternativas para continuar los estudios.
* Contribuir a mejorar el acceso a la información educativa en Cartagena.

---

## Tecnologías Utilizadas

* **Frontend:** React
* **Backend:**Node.js + Express
* **Base de datos:** PostgreSQL
* **Herramientas de desarrollo:** Visual Studio Code, Git, GitHub

---

## Estructura del Proyecto (Frontend)

El frontend está organizado bajo una arquitectura modular dentro de la carpeta frontend/:

```text
frontend/
├── public/                   # Archivos públicos estáticos
├── src/                      # Código fuente principal de la aplicación
│   ├── assets/               # Recursos estáticos (fuentes, imágenes e íconos en formato img)
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   ├── becas/                # Módulo específico para la gestión y vista de becas
│   │   ├── components/
│   │   └── layout/
│   ├── components/           # Componentes globales y reutilizables en toda la app
│   │   ├── becaCard/
│   │   ├── becaDetails/
│   │   ├── error/
│   │   ├── icons/
│   │   ├── input/
│   │   └── panelAccesible/
│   ├── context/              # Manejo de estado global con Context API
│   │   └── BecaContext.jsx   # Contexto para compartir datos de becas
│   ├── home/                 # Módulo de la página principal (Landing Page)
│   │   ├── components/
│   │   ├── layout/
│   │   └── data.js           # Datos mockeados para información sobre becas
│   ├── hooks/                # Hooks personalizados
│   │   └── useFetch.jsx      # Hook reutilizable para realizar peticiones HTTP GET a las APIs
│   ├── programas/            # Módulo específico para la gestión y vista de programas
│   │   ├── components/
│   │   └── layout/
│   ├── skeletons/            # Pantallas de carga
│   │   ├── BecaCardSkeleton.jsx
│   │   └── BecaDetailsSkeleton.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── Router.jsx            # Configuración de rutas y navegación de la aplicación
├── .gitignore
├── eslint.config.js
└── index.html
```

---

## ⚙️ Instalación y Ejecución

Los pasos generales para desplegar el entorno local de UNIBECAS son:

1. **Clonar el repositorio:**
   git clone https://github.com/Unibecas/unibecas
   ```
2. **Ingresar a la carpeta del proyecto:**
   cd unibecas

3. **Instalar las dependencias necesarias:**
   cd frontend
   npm install

4. **Ejecutar la aplicación:**
   npm run dev

---

## 📅 Gestión del Proyecto

* **Cronograma de actividades:** [Ver hoja de cálculo en Google Sheets](https://docs.google.com/spreadsheets/d/1tx0LFD_E3tvL6UWLJoa38dDQtx1a4-coM4JHS3S51H4/edit?usp=sharing)

---

## 👨‍💻 Autores

Proyecto académico desarrollado en el programa **Análisis y Desarrollo de Software** del **Servicio Nacional de Aprendizaje (SENA)** por:

* **Jesus Berrocal**
* **Alexander Cassiani**
* **José Centeno**
* **Elias Poveda**
