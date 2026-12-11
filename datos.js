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
  // 
  noticias: [
    {
      id: 1,
      titulo: "¡Estrenamos el Portal Web Oficial del CEB!",
      fecha: "10-12-2026",
      categoria: "Comunidad CEB",
      resumen: "Ya está al aire nuestra plataforma estudiantil para consultar boletines, calendario académico, directorio de la facultad, encuestas y preguntas frecuentes.",
      contenido: "Con el objetivo de fortalecer la comunicación y el acceso a la información en el Proyecto Curricular de Biología, lanzamos el portal web oficial del Consejo Estudiantil de Biología (CEB).\n\nEn este espacio podrás mantenerte al día con los comunicados oficiales, revisar el conducto regular y los correos de las dependencias de la Universidad Distrital, participar en encuestas estudiantiles y enviarnos tus inquietudes directamente desde el celular o el computador."
    },
    {
      id: 2,
      titulo: "BIOlimpiadas Navideñas: integración y juegos en Maca B",
      fecha: "11-12-2026",
      categoria: "Bienestar e Integración",
      resumen: "Este viernes 11 de diciembre a las 9:00 a. m. en Maca B nos encontramos para compartir juegos, actividades decembrinas y premiación al equipo ganador.",
      contenido: "Desde el Consejo Estudiantil de Biología invitamos a toda la comunidad estudiantil, sin importar el semestre que estén cursando, a participar en nuestras BIOlimpiadas Navideñas.\n\nDetalles del encuentro:\n- Fecha: Viernes 11 de diciembre de 2026\n- Hora: 9:00 a. m.\n- Lugar: Sede Macarena B (Maca B)\n\nSerá una mañana de integración, retos recreativos y espíritu decembrino con premio especial para el equipo ganador. ¡Los esperamos con toda la energía!"
    },
    {
      id: 3,
      titulo: "Última Asamblea Informativa del Año",
      fecha: "11-12-2026",
      categoria: "Asamblea",
      resumen: "Nos reunimos este viernes 11 de diciembre a las 12:30 p. m. en Maca B para conversar sobre el Nuevo Plan de Estudios, infraestructura, representación y salidas de campo.",
      contenido: "Convocamos a todo el estudiantado de Biología a participar en nuestra última asamblea informativa del año, un espacio abierto para dialogar sobre la situación actual de la universidad y nuestro proyecto curricular.\n\nPuntos principales a tratar:\n- Nuevo Plan de Estudios\n- Infraestructura y laboratorios\n- Representación estudiantil\n- Garantías y planeación de Salidas de Campo\n\nFecha: Viernes 11 de diciembre de 2026\nHora: 12:30 p. m.\nLugar: Sede Macarena B (Maca B)"
    },
    {
      id: 4,
      titulo: "Ceremonia de Graduación FCMN 2026",
      fecha: "11-12-2026",
      categoria: "Grados",
      resumen: "Felicitamos a nuestros nuevos egresados y egresadas. La ceremonia se realizará este viernes 11 de diciembre a las 3:00 p. m. en el Auditorio Fundadores.",
      contenido: "La Rectoría, la Vicerrectoría Académica, la Decanatura, la Secretaría Académica y las Coordinaciones de la Facultad de Ciencias Matemáticas y Naturales (FCMN) realizan la ceremonia de graduación.\n\nInformación logística para graduandos e invitados:\n- Fecha: Viernes 11 de diciembre de 2026\n- Hora: 3:00 p. m.\n- Lugar: Auditorio Fundadores - Sede La Candelaria (Calle 12 No. 4-30, entrada principal)\n\nRecomendaciones importantes:\n- Se agradece puntual asistencia.\n- No se permite el ingreso de niños menores de siete (7) años.\n- La sede no cuenta con servicio de parqueadero."
    },
    {
      id: 5,
      titulo: "Cierre de clases e inicio de vacaciones de fin de año",
      fecha: "11-12-2026",
      categoria: "Académico",
      resumen: "Finalizan las actividades académicas del periodo actual y entramos en receso. Revisa las fechas clave de preinscripción y matrículas antes de desconectarte.",
      contenido: "A partir del viernes 11 de diciembre culminan las clases del semestre y damos inicio al periodo de vacaciones de fin de año.\n\nDesde el CEB les deseamos un excelente descanso tras el cierre de laboratorios, entregas finales y salidas de campo. Antes de desconectarse por completo, recuerden revisar en nuestra sección de noticias las fechas de preinscripción de espacios académicos (del 15 al 19 de diciembre) para evitar contratiempos en el periodo 2027-1."
    },
    {
      id: 6,
      titulo: "Calendario Académico Pre 2027-1 y Semestre 2027-1",
      fecha: "10-12-2026",
      categoria: "Calendario UD",
      resumen: "Consulta todas las fechas oficiales de preinscripción, pagos, inscripción de asignaturas por Cóndor, inicio de clases y cortes evaluativos para 2027-1.",
      contenido: "Compartimos el cronograma oficial de procesos previos y desarrollo académico para el primer semestre de 2027:\n\nFECHAS PRE 2027-1:\n- Preinscripción de espacios académicos: 15 al 19 de diciembre de 2026\n- Generación de recibos (seguro estudiantil matrícula 0) y listados de reingresos/transferencias: 16 de diciembre de 2026\n- Pago ordinario: 16 de diciembre de 2026 al 18 de enero de 2027\n- Pago extraordinario: 19 al 27 de enero de 2027\n- Inscripción automática (pago ordinario) y publicación de horarios: 19 de enero de 2027\n- Inscripción de materias por facultades: 20 al 25 de enero de 2027\n- Inscripción todas las facultades (segunda lengua, electivas y cátedra): 26 al 29 de enero de 2027\n- Adiciones, cancelaciones y cambios de grupo (vía Cóndor): 20 al 29 de enero de 2027\n- Solicitud de aplazamiento de semestre: 1 al 11 de febrero de 2027\n\nCALENDARIO SEMESTRE 2027-1:\n- Inicio de clases: 1 de febrero de 2027\n- Receso de Semana Santa: 22 al 27 de marzo de 2027\n- Cierre Primer Corte: 3 de abril de 2027\n- Publicación oferta intersemestrales: 19 de abril de 2027\n- Cierre Segundo Corte: 29 de mayo de 2027\n- Cierre Tercer Corte: 5 de junio de 2027\n- Habilitaciones: 8 al 12 de junio de 2027\n- Cierre de Semestre: 14 de junio de 2027\n- Inicio intersemestrales 2027-2: 21 de junio de 2027\n- Inicio periodo 2027-3: 2 de agosto de 2027"
    },
    {
      id: 7,
      titulo: "Proceso de Inscripción Saber Pro y Saber TyT 2027-1",
      fecha: "10-12-2026",
      categoria: "Saber Pro",
      resumen: "Si ya cursaste y aprobaste al menos el 75 % de tus créditos, revisa los plazos y pasos de la Circular N.° 029-2026 para presentar el examen el 23 de mayo de 2027.",
      contenido: "De acuerdo con la Circular N.° 029-2026 de la Vicerrectoría de Formación, se abre el proceso de inscripción para los exámenes Saber Pro y Saber TyT del primer semestre de 2027 (en Colombia o en el exterior), cuya aplicación será el 23 de mayo de 2027.\n\nREQUISITO:\nHaber cursado y aprobado al menos el 75 % de los créditos académicos del plan de estudios (Decreto 4216 de 2009).\n\nFECHAS CLAVE:\n- Solicitud de registro y actualización de datos ante Coordinación: 7 de diciembre de 2026 al 12 de febrero de 2027.\n- Cargue en Prisma por Coordinación, recepción de usuario/clave ICFES, pago e inscripción (Periodo Ordinario): 12 de enero al 12 de febrero de 2027.\n- Registro, pago e inscripción (Periodo Extraordinario): 15 al 26 de febrero de 2027.\n\nPASOS A SEGUIR:\n1. Acércate a la Coordinación de Biología para verificar y actualizar tus datos personales, de contacto y documento de identidad, y solicitar tu registro.\n2. Cuando el ICFES envíe el usuario y la clave temporal a tu correo institucional, ingresa al aplicativo Prisma y completa los datos académicos, personales y socioeconómicos.\n3. Genera la referencia de pago en Prisma (el valor oficial se consulta directamente en la web del ICFES) y realiza el pago.\n4. Verifica en la plataforma que tu inscripción haya quedado confirmada exitosamente."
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
