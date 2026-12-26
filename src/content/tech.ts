export type TechCategory =
  'language' | 'web' | 'mobile' | 'backend' | 'data' | 'devops' | 'design' | 'embedded' | 'ai'

/** Ključ je `id` simbola u `public/tech.svg`. */
export const TECH = {
  typescript: { name: 'TypeScript', color: '#3178C6', category: 'language' },
  javascript: { name: 'JavaScript', color: '#8A7A00', category: 'language' },
  python: { name: 'Python', color: '#3776AB', category: 'language' },
  c: { name: 'C', color: '#5C6BC0', category: 'language' },
  cplusplus: { name: 'C++', color: '#00599C', category: 'language' },
  csharp: { name: 'C#', color: '#512BD4', category: 'language' },
  go: { name: 'Go', color: '#00ADD8', category: 'language' },
  kotlin: { name: 'Kotlin', color: '#7F52FF', category: 'language' },
  swift: { name: 'Swift', color: '#F05138', category: 'language' },
  react: { name: 'React', color: '#149ECA', category: 'web' },
  nextdotjs: { name: 'Next.js', color: '#000000', category: 'web' },
  angular: { name: 'Angular', color: '#DD0031', category: 'web' },
  tailwindcss: { name: 'Tailwind CSS', color: '#06B6D4', category: 'web' },
  expo: { name: 'Expo', color: '#000020', category: 'mobile' },
  dotnet: { name: '.NET', color: '#512BD4', category: 'backend' },
  nodedotjs: { name: 'Node.js', color: '#5FA04E', category: 'backend' },
  nestjs: { name: 'NestJS', color: '#E0234E', category: 'backend' },
  express: { name: 'Express', color: '#000000', category: 'backend' },
  graphql: { name: 'GraphQL', color: '#E10098', category: 'backend' },
  socketdotio: { name: 'Socket.IO', color: '#010101', category: 'backend' },
  fastapi: { name: 'FastAPI', color: '#009688', category: 'backend' },
  postgresql: { name: 'PostgreSQL', color: '#4169E1', category: 'data' },
  mongodb: { name: 'MongoDB', color: '#47A248', category: 'data' },
  redis: { name: 'Redis', color: '#FF4438', category: 'data' },
  neo4j: { name: 'Neo4j', color: '#4581C3', category: 'data' },
  sqlite: { name: 'SQLite', color: '#0F80CC', category: 'data' },
  linux: { name: 'Linux', color: '#0A1F44', category: 'embedded' },
  arduino: { name: 'Arduino', color: '#00878F', category: 'embedded' },
  raspberrypi: { name: 'Raspberry Pi', color: '#A22846', category: 'embedded' },
  espressif: { name: 'ESP32', color: '#E7352C', category: 'embedded' },
  mqtt: { name: 'MQTT', color: '#660066', category: 'embedded' },
  opencv: { name: 'OpenCV', color: '#5C3EE8', category: 'ai' },
  tensorflow: { name: 'TensorFlow', color: '#FF6F00', category: 'ai' },
  docker: { name: 'Docker', color: '#2496ED', category: 'devops' },
  githubactions: { name: 'GitHub Actions', color: '#2088FF', category: 'devops' },
  github: { name: 'GitHub', color: '#181717', category: 'devops' },
  figma: { name: 'Figma', color: '#F24E1E', category: 'design' },
} as const satisfies Record<string, { name: string; color: string; category: TechCategory }>

export type TechId = keyof typeof TECH
export const TECH_IDS = Object.keys(TECH) as TechId[]
