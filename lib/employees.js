export const employees = [
  {
    id: 'santiago-munar',
    name: 'Santiago Munar Ortiz',
    idDocument: 'C.C. 1.004.640.971',
    role: 'Desarrollador Full Stack',
    company: 'VIDECOL PRODUCTOS ECOLOGICOS',
    nit: '901 674 642-9',
    type: 'Contrato por prestación de servicios',
    dates: '25 de Junio de 2023 - 1 de Enero de 2024',
    location: 'Bogotá, Distrito Capital, Colombia · Presencial (Jornada completa)',
    salary: '75% de un Salario Mínimo Legal Vigente (Colombia)',
    description: `Como Full-stack Developer en Videcol, Santiago Munar Ortiz ha liderado el diseño y desarrollo de aplicaciones web de alto impacto, garantizando escalabilidad y eficiencia operativa. Su experiencia abarca desde la creación de interfaces centradas en el usuario hasta la arquitectura backend y gestión cloud.\n\n**Logros y Responsabilidades Clave:**\n\n• Desarrollo e integración de arquitecturas Full-Stack (JS, TS, Python, Java).\n• Despliegue de infraestructura cloud segura (AWS) y bases de datos (SQL/NoSQL).\n• Automatización de flujos CI/CD para optimización de entregas.\n• Aseguramiento de calidad, rendimiento y seguridad de sistemas críticos.`,
    skills: 'React, Next.js, Webpack, Arquitectura Cloud, CI/CD, SQL/NoSQL, Diseño UX/UI.'
  }
];

export const getEmployeeById = (id) => {
  return employees.find(emp => emp.id === id);
};