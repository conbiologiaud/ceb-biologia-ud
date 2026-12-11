// ============================================================================
// ARCHIVO DE DATOS DEL CEB
// ============================================================================

const DATOS_CEB = {
  // 1. CONFIGURACION GENERAL Y LOGOS
  config: {
    nombreCorto: "CEB - UD",
    nombreCompleto: "Consejo Estudiantil de Biología",
    universidad: "Universidad Distrital Francisco José de Caldas",
    logoCeb: "img/logo-ceb.png",           // Ruta de logo de las ranas
    logoBiologia: "img/logo-biologia.png", // Ruta de logo del programa
    correo: "conbiologiaud@gmail.com",
    instagram: "https://instagram.com/",
    formularioContacto: "", // 
    descripcionHero: "Espacio autónomo de representación, articulación y comunicación del estudiantado del Proyecto Curricular de Biología."
  },

  // 2. NOTICIAS Y COMUNICADOS
  // Para agregar una noticia nueva, copia desde { hasta }, y pegala arriba de las demas.
  noticias: [
    {
      id: 1,
      titulo: "Asamblea General de Estudiantes de Biología",
      fecha: "2026-12-12",
      categoria: "Asamblea",
      resumen: "Convocatoria abierta para revisar el calendario académico, salidas de campo y elección de delegados a mesas.",
      contenido: "Invitamos a toda la comunidad estudiantil de Biología a participar en nuestra próxima asamblea. Abordaremos el estado de los laboratorios, presupuesto para salidas de campo del próximo semestre y la articulación con las mesas de trabajo de la facultad."
    },
    {
      id: 2,
      titulo: "Apertura de convocatorias para Mesas de Trabajo",
      fecha: "2026-12-10",
      categoria: "Participación",
      resumen: "Únete a la Mesa de Género, Mesa de Infraestructura o Mesa Académica para construir propuestas desde el estudiantado.",
      contenido: "Las mesas de trabajo son espacios abiertos donde cualquier estudiante puede aportar. No necesitas tener experiencia previa en representación; puedes revisar las funciones de cada mesa en la pestaña correspondiente y escribirnos."
    },
    {
      id: 3,
      titulo: "Directorio actualizado de docentes y conducto regular",
      fecha: "2026-12-08",
      categoria: "Información",
      resumen: "Ya puedes consultar los correos institucionales y funciones de coordinación, decanatura y representantes.",
      contenido: "Con el objetivo de facilitar tus trámites académicos, solicitudes de laboratorios y seguimiento de casos, hemos recopilado los canales oficiales de atención en la sección de Mapa y Directorio."
    }
  ],

  // 3. MAPA JERARQUICO Y DIRECTORIO PUBLICO
  jerarquia: [
    {
      nombre: "Rectoría Universidad Distrital",
      cargo: "Rector / Rectora",
      estamento: "Directivas",
      correo: "rectoria@udistrital.edu.co",
      ubicacion: "Sede Aduanilla de Paiba",
      foto: "img/rectoria.jpg", // Si aun no tienes la foto, se mostraran sus iniciales
      funciones: "Máxima autoridad ejecutiva y académica de la universidad. Dirige las políticas institucionales, representa legalmente a la institución y preside el Consejo Académico."
    },
    {
      nombre: "Decanatura Facultad de Ciencias y Educación",
      cargo: "Decano / Decana",
      estamento: "Directivas",
      correo: "decanatura_fciencias@udistrital.edu.co",
      ubicacion: "Sede Macarena A",
      foto: "img/decanatura.jpg",
      funciones: "Coordina los proyectos curriculares de la facultad, gestiona recursos físicos y presupuestales de las licenciaturas y Biología, y preside el Consejo de Facultad."
    },
    {
      nombre: "Coordinación Proyecto Curricular de Biología",
      cargo: "Coordinador(a) de Carrera",
      estamento: "Directivas",
      correo: "biologia@udistrital.edu.co",
      ubicacion: "Sede Macarena B - Oficina Coordinación",
      foto: "img/coordinacion.jpg",
      funciones: "Gestiona horarios, inscripciones, homologaciones, avales de salidas de campo, trabajos de grado y preside el Consejo Curricular de Biología."
    },
    {
      nombre: "Secretaría Académica Biología",
      cargo: "Asistente Administrativo(a)",
      estamento: "Administrativos",
      correo: "sec_biologia@udistrital.edu.co",
      ubicacion: "Sede Macarena B",
      foto: "img/secretaria.jpg",
      funciones: "Recepción de solicitudes estudiantiles, certificados, actas del consejo curricular, atención en ventanilla y trámite de documentos."
    },
    {
      nombre: "Representación Estudiantil Consejo Curricular",
      cargo: "Representante Estudiantil (Principal y Suplente)",
      estamento: "Movimiento Estudiantil",
      correo: "conbiologiaud@gmail.com",
      ubicacion: "Espacio CEB - Macarena",
      foto: "img/rep-curricular.jpg",
      funciones: "Lleva la voz y las decisiones de la asamblea estudiantil ante el Consejo Curricular con voz y voto en decisiones académicas y administrativas."
    },
    {
      nombre: "Delegación Docentes Consejo Curricular",
      cargo: "Representantes Profesorales",
      estamento: "Docentes",
      correo: "biologia@udistrital.edu.co",
      ubicacion: "Sala de Profesores - Macarena B",
      foto: "img/docentes.jpg",
      funciones: "Participan en la evaluación de planes de estudio, comités de trabajos de grado, distribución académica y seguimiento curricular."
    }
  ],

  // 4. MESAS DE TRABAJO DE LA UNIVERSIDAD Y EL PROGRAMA
  mesas: [
    {
      nombre: "Mesa de Género y Diversidades",
      enfoque: "Prevención, acompañamiento y protocolos VBG",
      responsables: "Delegadas estudiantiles CEB y colectivo de género",
      contacto: "conbiologiaud@gmail.com",
      funciones: "Acompañamiento inicial en rutas de atención contra violencias basadas en género, pedagogía en el programa y seguimiento a protocolos institucionales."
    },
    {
      nombre: "Mesa de Infraestructura y Laboratorios",
      enfoque: "Equipos, reactivos, colecciones y espacios físicos",
      responsables: "Comisión de infraestructura CEB",
      contacto: "conbiologiaud@gmail.com",
      funciones: "Diagnóstico del estado de laboratorios, herbarios, colecciones biológicas, salones y gestión de mantenimiento ante la facultad."
    },
    {
      nombre: "Mesa Académica y Curricular",
      enfoque: "Plan de estudios, créditos y salidas de campo",
      responsables: "Representantes curriculares y monitores",
      contacto: "conbiologiaud@gmail.com",
      funciones: "Análisis de mallas curriculares, revisión de syllabus, garantías para salidas de campo y apoyo en procesos de acreditación."
    },
    {
      nombre: "Mesa de Bienestar y Permanencia",
      enfoque: "Apoyo alimentario, salud mental y matrículas",
      responsables: "Comisión de bienestar CEB",
      contacto: "conbiologiaud@gmail.com",
      funciones: "Articulación con Bienestar Institucional para difundir apoyos socioeconómicos, reliquidaciones, servicio médico y acompañamiento psicosocial."
    }
  ],

  // 5. ENCUESTAS ACTIVAS
  // Los estudiantes pueden votar directo en la web (se guarda en su navegador)
  // o abrir un enlace externo si pones uno en linkExterno.
  encuestas: [
    {
      id: "encuesta-salidas-2027",
      titulo: "¿Cuál es la principal dificultad que has tenido con las salidas de campo?",
      descripcion: "Esta consulta nos ayuda a llevar datos concretos al próximo Consejo Curricular.",
      cierre: "Cierra el 20 de diciembre de 2026",
      linkExterno: "",
      opciones: [
        { texto: "Falta de transporte o demoras en avales", votos: 18 },
        { texto: "Cruce de fechas entre varias asignaturas", votos: 24 },
        { texto: "Costos de manutención o equipos personales", votos: 15 },
        { texto: "No he tenido inconvenientes", votos: 5 }
      ]
    },
    {
      id: "encuesta-horarios-asamblea",
      titulo: "¿Qué franja horaria prefieres para las asambleas del CEB?",
      descripcion: "Queremos garantizar la mayor asistencia posible sin cruzar tus clases.",
      cierre: "Cierra el 18 de diciembre de 2026",
      linkExterno: "",
      opciones: [
        { texto: "Mediodía (12:00 m. - 2:00 p. m.)", votos: 31 },
        { texto: "Tarde (4:00 p. m. - 6:00 p. m.)", votos: 14 },
        { texto: "Modalidad híbrida (presencial + transmisión)", votos: 27 }
      ]
    }
  ],

  // 6. PREGUNTAS FRECUENTES (FAQ)
  faqs: [
    {
      categoria: "Trámites Académicos",
      pregunta: "¿Cuál es el conducto regular si tengo un problema con una nota o asignatura?",
      respuesta: "1) Diálogo directo con el docente de la asignatura. 2) Si no hay solución, radicar solicitud escrita ante la Coordinación del Proyecto Curricular de Biología. 3) En última instancia, escalar el caso al Consejo Curricular con copia al CEB para hacer seguimiento."
    },
    {
      categoria: "Salidas de Campo",
      pregunta: "¿Qué requisitos necesito tener al día antes de una salida de campo?",
      respuesta: "Debes contar con certificado de EPS o sistema de salud vigente, seguro estudiantil activo (se tramita por la universidad al estar matriculado), formato de consentimiento/riesgos diligenciado y aval aprobado por la coordinación."
    },
    {
      categoria: "Consejo Estudiantil",
      pregunta: "¿Cómo puedo participar en el CEB si no soy representante oficial?",
      respuesta: "El CEB es un espacio abierto. Puedes asistir a las asambleas generales, integrarte a cualquiera de las mesas de trabajo o escribirnos directamente con propuestas, denuncias o iniciativas estudiantiles."
    },
    {
      categoria: "Laboratorios",
      pregunta: "¿Cómo se solicitan espacios o equipos de laboratorio para proyectos de investigación?",
      respuesta: "Debes contar con el aval de un docente tutor o grupo de investigación, verificar disponibilidad con el laboratorista encargado en Macarena B y diligenciar la planilla de préstamo con antelación."
    }
  ]
};
