const usuarios = [
  {
    usuario: "directivo",
    password: "directivo123",
    perfil: "directivo",
    nombre: "Dirección General"
  },
  {
    usuario: "admin",
    password: "admin123",
    perfil: "administrativo",
    nombre: "Área Administrativa"
  },
  {
    usuario: "estudiante",
    password: "estudiante123",
    perfil: "estudiante",
    nombre: "Karla Michelle Ramírez Soto",
    matricula: "CMP005"
  }
];

const alumnos = [
  {
    id: 1,
    nombre: "Juan Pablo Hernández López",
    matricula: "CMP001",
    especialidad: "Computación",
    semestre: "3",
    grupo: "3A",
    telefono: "427 123 4567",
    estado: "Dentro"
  },
  {
    id: 2,
    nombre: "María Fernanda Ruiz Torres",
    matricula: "CMP002",
    especialidad: "Computación",
    semestre: "5",
    grupo: "5A",
    telefono: "427 987 6543",
    estado: "Tarde"
  },
  {
    id: 3,
    nombre: "Carlos Alberto Gómez Pérez",
    matricula: "EB001",
    especialidad: "Ejecutivo Bilingüe",
    semestre: "2",
    grupo: "2B",
    telefono: "427 555 1200",
    estado: "Fuera"
  },
  {
    id: 4,
    nombre: "Ana Sofía Martínez Díaz",
    matricula: "EB002",
    especialidad: "Ejecutivo Bilingüe",
    semestre: "4",
    grupo: "4B",
    telefono: "427 789 3321",
    estado: "Dentro"
  },
  {
    id: 5,
    nombre: "Karla Michelle Ramírez Soto",
    matricula: "CMP005",
    especialidad: "Computación",
    semestre: "3",
    grupo: "3A",
    telefono: "427 123 0000",
    estado: "Dentro"
  },
  {
    id: 6,
    nombre: "Luis Ángel Mendoza Cruz",
    matricula: "CMP003",
    especialidad: "Computación",
    semestre: "1",
    grupo: "1A",
    telefono: "427 402 9000",
    estado: "Incidencia"
  },
  {
    id: 7,
    nombre: "Valeria Monserrat Peña Ríos",
    matricula: "EB003",
    especialidad: "Ejecutivo Bilingüe",
    semestre: "6",
    grupo: "6B",
    telefono: "427 567 1111",
    estado: "Fuera"
  },
  {
    id: 8,
    nombre: "Diego Armando Salinas Vega",
    matricula: "CMP004",
    especialidad: "Computación",
    semestre: "6",
    grupo: "6A",
    telefono: "427 876 9912",
    estado: "Tarde"
  }
];

let historial = [
  {
    fecha: "2026-05-28",
    matricula: "CMP001",
    nombre: "Juan Pablo Hernández López",
    especialidad: "Computación",
    semestre: "3",
    entrada: "07:48",
    salida: "---",
    estado: "Dentro",
    observacion: "Salida pendiente"
  },
  {
    fecha: "2026-05-28",
    matricula: "CMP002",
    nombre: "María Fernanda Ruiz Torres",
    especialidad: "Computación",
    semestre: "5",
    entrada: "08:22",
    salida: "---",
    estado: "Tarde",
    observacion: "Entrada fuera de horario"
  },
  {
    fecha: "2026-05-28",
    matricula: "EB001",
    nombre: "Carlos Alberto Gómez Pérez",
    especialidad: "Ejecutivo Bilingüe",
    semestre: "2",
    entrada: "07:55",
    salida: "13:10",
    estado: "Fuera",
    observacion: "Registro completo"
  },
  {
    fecha: "2026-05-28",
    matricula: "EB002",
    nombre: "Ana Sofía Martínez Díaz",
    especialidad: "Ejecutivo Bilingüe",
    semestre: "4",
    entrada: "07:50",
    salida: "---",
    estado: "Dentro",
    observacion: "Salida pendiente"
  },
  {
    fecha: "2026-05-28",
    matricula: "CMP005",
    nombre: "Karla Michelle Ramírez Soto",
    especialidad: "Computación",
    semestre: "3",
    entrada: "07:48",
    salida: "---",
    estado: "Dentro",
    observacion: "Salida pendiente"
  },
  {
    fecha: "2026-05-27",
    matricula: "CMP005",
    nombre: "Karla Michelle Ramírez Soto",
    especialidad: "Computación",
    semestre: "3",
    entrada: "07:52",
    salida: "13:08",
    estado: "Completo",
    observacion: "Registro completo"
  },
  {
    fecha: "2026-05-26",
    matricula: "CMP005",
    nombre: "Karla Michelle Ramírez Soto",
    especialidad: "Computación",
    semestre: "3",
    entrada: "08:19",
    salida: "13:15",
    estado: "Tarde",
    observacion: "Entrada fuera de horario"
  },
  {
    fecha: "2026-05-23",
    matricula: "CMP005",
    nombre: "Karla Michelle Ramírez Soto",
    especialidad: "Computación",
    semestre: "3",
    entrada: "---",
    salida: "---",
    estado: "Incidencia",
    observacion: "No se detectó credencial"
  },
  {
    fecha: "2026-05-28",
    matricula: "CMP003",
    nombre: "Luis Ángel Mendoza Cruz",
    especialidad: "Computación",
    semestre: "1",
    entrada: "08:35",
    salida: "---",
    estado: "Incidencia",
    observacion: "Credencial no detectada"
  },
  {
    fecha: "2026-05-28",
    matricula: "EB003",
    nombre: "Valeria Monserrat Peña Ríos",
    especialidad: "Ejecutivo Bilingüe",
    semestre: "6",
    entrada: "07:45",
    salida: "13:05",
    estado: "Fuera",
    observacion: "Registro completo"
  },
  {
    fecha: "2026-05-28",
    matricula: "CMP004",
    nombre: "Diego Armando Salinas Vega",
    especialidad: "Computación",
    semestre: "6",
    entrada: "08:18",
    salida: "13:20",
    estado: "Tarde",
    observacion: "Retardo recurrente"
  }
];

let incidencias = [
  {
    fecha: "2026-05-28",
    matricula: "CMP002",
    alumno: "María Fernanda Ruiz Torres",
    tipo: "Llegada tarde",
    descripcion: "La alumna registró entrada después del horario establecido.",
    estado: "Pendiente"
  },
  {
    fecha: "2026-05-28",
    matricula: "CMP003",
    alumno: "Luis Ángel Mendoza Cruz",
    tipo: "Credencial no detectada",
    descripcion: "El lector no reconoció la credencial del alumno.",
    estado: "Pendiente"
  }
];

let solicitudesEstudiante = [
  {
    fecha: "2026-05-23",
    tipo: "No aparece mi entrada",
    prioridad: "Normal",
    descripcion: "El lector no detectó mi credencial al entrar.",
    estado: "En revisión"
  }
];

const avisosEstudiante = [
  {
    titulo: "Salida pendiente",
    fecha: "2026-05-28",
    mensaje: "Tu entrada de hoy está registrada, pero aún no aparece una salida."
  },
  {
    titulo: "Verifica tus registros",
    fecha: "2026-05-26",
    mensaje: "Se detectó una entrada fuera de horario. Si consideras que fue un error, puedes reportarlo."
  },
  {
    titulo: "Credencial digital",
    fecha: "2026-05-23",
    mensaje: "Recuerda que tu credencial debe estar activa para agilizar el acceso."
  }
];

const auditoria = [
  {
    fecha: "2026-05-28 08:10",
    usuario: "admin",
    perfil: "Administrativo",
    accion: "Consulta de historial",
    detalle: "Revisión de registros de Computación"
  },
  {
    fecha: "2026-05-28 08:25",
    usuario: "admin",
    perfil: "Administrativo",
    accion: "Registro de incidencia",
    detalle: "Credencial no detectada en alumno CMP003"
  },
  {
    fecha: "2026-05-28 09:00",
    usuario: "directivo",
    perfil: "Directivo",
    accion: "Consulta de reporte",
    detalle: "Reporte diario de entradas y salidas"
  }
];
