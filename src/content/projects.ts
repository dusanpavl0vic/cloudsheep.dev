import type { Localized } from '@/i18n/config'
import type { TechId } from './tech'

export type ProjectKind = 'web' | 'mobile' | 'iot' | 'linux' | 'vision' | 'algorithms'
/** Redosled filtera. Prikazuju se samo oblasti koje imaju bar jedan projekat. */
export const PROJECT_KINDS: readonly ProjectKind[] = [
  'web',
  'mobile',
  'iot',
  'linux',
  'vision',
  'algorithms',
]

export interface ArchitectureNode {
  tech: TechId
  name: string
  text: string
}

export interface ProjectCopy {
  category: string
  /** Poreklo projekta: studentski, timski… Uvek piše otvoreno. */
  context: string
  role: string
  short: string
  body: string[]
  result: string
  nodes: ArchitectureNode[]
}

export interface Project {
  slug: string
  name: string
  year: string
  featured: boolean
  kinds: readonly ProjectKind[]
  stack: readonly TechId[]
  /** Kako delovi međusobno razgovaraju. */
  bus: string
  command: string
  repo: string
  copy: Localized<ProjectCopy>
}

const GITHUB = 'https://github.com/dusanpavl0vic'

export const PROJECTS: readonly Project[] = [
  {
    slug: 'f1-race-iot',
    name: 'F1 Race IoT Platform',
    year: '2026',
    featured: true,
    kinds: ['iot', 'web'],
    stack: ['csharp', 'dotnet', 'typescript', 'nextdotjs', 'mqtt', 'docker'],
    bus: 'MQTT',
    command: 'docker compose up',
    repo: `${GITHUB}/F1RaceIoTSimulationPlatform`,
    copy: {
      en: {
        category: 'IoT · microservices',
        context: 'Open source',
        role: 'Design and development',
        short: 'Replays Formula 1 telemetry over MQTT and turns it into a live race dashboard.',
        body: [
          'Live race data is hard to test against, because races do not happen on demand. This platform replays recorded Formula 1 telemetry as if the race were running now.',
          'Three .NET services do the work: feed replay, event normalization and race state. They talk only over MQTT, and each is split into domain, application and API layers. A Next.js dashboard shows the race as it unfolds.',
        ],
        result: 'A live race from recorded data, started with one command.',
        nodes: [
          { tech: 'csharp', name: 'Feed replay', text: 'publishes recorded telemetry over MQTT' },
          { tech: 'dotnet', name: 'Event normalization', text: 'checks and types every message' },
          { tech: 'csharp', name: 'Race state', text: 'keeps positions, gaps and laps' },
          { tech: 'nextdotjs', name: 'Live dashboard', text: 'updates as the race unfolds' },
        ],
      },
      sr: {
        category: 'IoT · mikroservisi',
        context: 'Otvoren kod',
        role: 'Dizajn i razvoj',
        short:
          'Pušta snimljenu Formula 1 telemetriju preko MQTT-a i pretvara je u praćenje trke uživo.',
        body: [
          'Sistem za praćenje trke teško je testirati, jer trke nema kad ti zatreba. Ova platforma pušta snimljenu Formula 1 telemetriju kao da se trka vozi sada.',
          'Posao rade tri .NET servisa: puštanje snimka, normalizacija događaja i stanje trke. Komuniciraju samo preko MQTT-a, a svaki je podeljen na domenski, aplikativni i API sloj. Tok trke prikazuje Next.js kontrolna tabla.',
        ],
        result: 'Trka uživo iz snimljenih podataka, pokrenuta jednom komandom.',
        nodes: [
          {
            tech: 'csharp',
            name: 'Puštanje snimka',
            text: 'šalje snimljenu telemetriju preko MQTT-a',
          },
          { tech: 'dotnet', name: 'Normalizacija', text: 'proverava i tipizira svaku poruku' },
          { tech: 'csharp', name: 'Stanje trke', text: 'čuva pozicije, razmake i krugove' },
          { tech: 'nextdotjs', name: 'Kontrolna tabla', text: 'osvežava se dok trka traje' },
        ],
      },
    },
  },
  {
    slug: 'kernel-thread-inspector',
    name: 'Kernel Thread Inspector',
    year: '2026',
    featured: true,
    kinds: ['linux'],
    stack: ['c', 'linux'],
    bus: 'syscall · ioctl',
    command: 'insmod my_threads_mod.ko',
    repo: `${GITHUB}/NOS`,
    copy: {
      en: {
        category: 'Linux kernel · C',
        context: 'University project',
        role: 'Kernel and user-space code',
        short: 'A Linux system call and a kernel module that report every thread of a process.',
        body: [
          'The project adds a system call to the Linux kernel. Give it a process ID and it fills your buffer with one record per thread: state, priority, scheduling policy, CPU affinity, user and system time, and context switches.',
          'The same data is available without rebuilding the kernel, through a loadable module that answers ioctl calls on /dev/my_threads. The thread list is read under an RCU lock into a kernel buffer, and copied to user space only after the lock is released, because that copy may sleep.',
        ],
        result: 'One data structure, two ways into the kernel: a syscall and a module.',
        nodes: [
          { tech: 'c', name: 'User program', text: 'asks for a PID, sorts threads by CPU time' },
          { tech: 'linux', name: 'Syscall or ioctl', text: 'number 470, or /dev/my_threads' },
          { tech: 'linux', name: 'Thread walk', text: 'reads every task under an RCU lock' },
          { tech: 'c', name: 'Copy to user', text: 'runs only after the lock is released' },
        ],
      },
      sr: {
        category: 'Linux kernel · C',
        context: 'Studentski projekat',
        role: 'Kernel i korisnički kod',
        short: 'Linux sistemski poziv i kernel modul koji prikazuju svaku nit jednog procesa.',
        body: [
          'Projekat dodaje sistemski poziv u Linux kernel. Zadaš mu ID procesa, a on popuni bafer jednim zapisom po niti: stanje, prioritet, politika raspoređivanja, dozvoljena jezgra, korisničko i sistemsko vreme i promene konteksta.',
          'Isti podaci su dostupni i bez ponovnog prevođenja kernela, kroz modul koji odgovara na ioctl pozive nad /dev/my_threads. Lista niti se čita pod RCU zaštitom u kernelski bafer. U korisnički prostor se kopira tek kad se zaštita otpusti, jer to kopiranje sme da spava.',
        ],
        result: 'Jedna struktura podataka, dva puta do kernela: sistemski poziv i modul.',
        nodes: [
          { tech: 'c', name: 'Korisnički program', text: 'traži PID, sortira niti po CPU vremenu' },
          { tech: 'linux', name: 'Syscall ili ioctl', text: 'broj 470 ili /dev/my_threads' },
          { tech: 'linux', name: 'Prolaz kroz niti', text: 'čita svaku nit pod RCU zaštitom' },
          { tech: 'c', name: 'Kopiranje', text: 'tek kad se zaštita otpusti' },
        ],
      },
    },
  },
  {
    slug: 'computer-vision',
    name: 'Computer Vision Lab',
    year: '2025',
    featured: true,
    kinds: ['vision', 'algorithms'],
    stack: ['python', 'opencv'],
    bus: 'OpenCV · NumPy',
    command: 'python Lab5/main.py',
    repo: `${GITHUB}/Computer_vision`,
    copy: {
      en: {
        category: 'Robotics · computer vision',
        context: 'University project',
        role: 'Algorithms and code',
        short: 'Camera calibration, marker tracking and classic image processing in Python.',
        body: [
          'A set of small programs that cover the path from raw pixels to a position in space. The last one calibrates a camera from photos of an ArUco board, then finds the board in a video and draws its position and orientation on every frame. Robots use the same step to work out where they are.',
          'The rest builds up to it: convolution, histograms, Otsu thresholding, morphology, Canny edges, Hough lines and circles, Harris corners, panorama stitching and image classification with a pretrained network.',
        ],
        result: 'From a video frame to a marker pose in 3D.',
        nodes: [
          { tech: 'python', name: 'Calibration', text: 'camera matrix from photos of a board' },
          { tech: 'opencv', name: 'Marker detection', text: 'ArUco corners and IDs in each frame' },
          {
            tech: 'opencv',
            name: 'Pose estimation',
            text: 'rotation and translation of the board',
          },
          { tech: 'python', name: 'Overlay', text: 'axes drawn on the undistorted video' },
        ],
      },
      sr: {
        category: 'Robotika · računarski vid',
        context: 'Studentski projekat',
        role: 'Algoritmi i kod',
        short: 'Kalibracija kamere, praćenje markera i klasična obrada slike u Python-u.',
        body: [
          'Niz malih programa koji pokrivaju put od sirovih piksela do položaja u prostoru. Poslednji kalibriše kameru pomoću fotografija ArUco table, zatim pronalazi tablu u snimku i na svakom kadru iscrtava njen položaj i orijentaciju. Isti korak koriste i roboti da odrede gde se nalaze.',
          'Ostali programi vode do toga: konvolucija, histogrami, Otsu prag, morfologija, Canny ivice, Hough linije i krugovi, Harris uglovi, spajanje panorame i klasifikacija slika gotovom mrežom.',
        ],
        result: 'Od kadra iz snimka do položaja markera u 3D prostoru.',
        nodes: [
          { tech: 'python', name: 'Kalibracija', text: 'matrica kamere iz fotografija table' },
          {
            tech: 'opencv',
            name: 'Detekcija markera',
            text: 'ArUco uglovi i oznake u svakom kadru',
          },
          { tech: 'opencv', name: 'Procena položaja', text: 'rotacija i translacija table' },
          { tech: 'python', name: 'Prikaz', text: 'ose iscrtane na ispravljenom snimku' },
        ],
      },
    },
  },
  {
    slug: 'healthmonitoring',
    name: 'HealthMonitoring',
    year: '2025',
    featured: true,
    kinds: ['iot', 'web'],
    stack: ['csharp', 'typescript', 'go', 'python', 'tensorflow', 'postgresql', 'mqtt', 'docker'],
    bus: 'gRPC · MQTT · NATS',
    command: 'docker compose up',
    repo: `${GITHUB}/HealthMonitoring`,
    copy: {
      en: {
        category: 'IoT · microservices',
        context: 'Open source',
        role: 'Design and development',
        short: 'IoT health monitoring in four languages, from simulated sensors to a prediction.',
        body: [
          'Simulated wearable sensors send readings such as heart rate, temperature, blood pressure and oxygen. Each service uses the language that suits its job.',
          'C# stores the records in PostgreSQL behind a gRPC contract. TypeScript compares readings with reference ranges over MQTT. Go collects them for analytics and asks a Python service, which runs a TensorFlow model, to predict what the person is doing.',
        ],
        result: 'Four languages, one system, one compose file.',
        nodes: [
          { tech: 'csharp', name: 'Data manager', text: 'gRPC in, PostgreSQL out' },
          {
            tech: 'typescript',
            name: 'Event manager',
            text: 'compares readings with reference ranges',
          },
          { tech: 'go', name: 'Analytics', text: 'collects events, publishes over NATS' },
          { tech: 'python', name: 'ML service', text: 'predicts the activity with TensorFlow' },
        ],
      },
      sr: {
        category: 'IoT · mikroservisi',
        context: 'Otvoren kod',
        role: 'Dizajn i razvoj',
        short: 'IoT praćenje zdravlja u četiri jezika, od simuliranih senzora do predikcije.',
        body: [
          'Simulirani nosivi senzori šalju očitavanja kao što su puls, temperatura, krvni pritisak i kiseonik. Svaki servis je u jeziku koji odgovara njegovom poslu.',
          'C# čuva zapise u PostgreSQL-u iza gRPC ugovora. TypeScript preko MQTT-a poredi očitavanja sa referentnim opsezima. Go ih skuplja za analitiku i pita Python servis, koji pokreće TensorFlow model, čime se osoba trenutno bavi.',
        ],
        result: 'Četiri jezika, jedan sistem, jedan compose fajl.',
        nodes: [
          { tech: 'csharp', name: 'Podaci', text: 'gRPC na ulazu, PostgreSQL na izlazu' },
          { tech: 'typescript', name: 'Događaji', text: 'poredi očitavanja sa opsezima' },
          { tech: 'go', name: 'Analitika', text: 'skuplja događaje, šalje preko NATS-a' },
          { tech: 'python', name: 'ML servis', text: 'predviđa aktivnost pomoću TensorFlow-a' },
        ],
      },
    },
  },
  {
    slug: 'ciphers-go',
    name: 'Ciphers in Go',
    year: '2025',
    featured: false,
    kinds: ['algorithms'],
    stack: ['go'],
    bus: 'TCP',
    command: 'go run .',
    repo: `${GITHUB}/Cipers_Go_DesktopApp`,
    copy: {
      en: {
        category: 'Algorithms · cryptography',
        context: 'University project',
        role: 'Algorithms and desktop app',
        short:
          'A desktop app that encrypts files and sends them over TCP, with hand-written ciphers.',
        body: [
          'The XXTEA block cipher, the CBC mode, the Rail Fence cipher and the Tiger hash are written by hand, without a crypto library. That is the point of the project: to see how each one works bit by bit.',
          'Around them is a desktop app that watches a folder, encrypts new files and sends them to another computer over TCP. The file travels with its hash, so the receiver can check that nothing changed. It is a learning project, not a replacement for audited cryptography.',
        ],
        result: 'Four algorithms from the specification to working code.',
        nodes: [
          { tech: 'go', name: 'Folder watcher', text: 'picks up new files' },
          { tech: 'go', name: 'Cipher', text: 'XXTEA with CBC, or Rail Fence' },
          { tech: 'go', name: 'Tiger hash', text: 'fingerprint of the content' },
          { tech: 'go', name: 'TCP transfer', text: 'sends the file, its size and hash' },
        ],
      },
      sr: {
        category: 'Algoritmi · kriptografija',
        context: 'Studentski projekat',
        role: 'Algoritmi i desktop aplikacija',
        short:
          'Desktop aplikacija koja šifruje fajlove i šalje ih preko TCP-a, sa ručno pisanim algoritmima.',
        body: [
          'Blokovska šifra XXTEA, režim CBC, šifra Rail Fence i heš funkcija Tiger napisani su ručno, bez kriptografske biblioteke. To i jeste cilj projekta: videti kako svaki algoritam radi, bit po bit.',
          'Oko njih je desktop aplikacija koja prati folder, šifruje nove fajlove i šalje ih drugom računaru preko TCP-a. Uz fajl putuje i njegov heš, pa primalac može da proveri da se ništa nije promenilo. Ovo je projekat za učenje, a ne zamena za proverenu kriptografiju.',
        ],
        result: 'Četiri algoritma, od specifikacije do koda koji radi.',
        nodes: [
          { tech: 'go', name: 'Praćenje foldera', text: 'uzima nove fajlove' },
          { tech: 'go', name: 'Šifra', text: 'XXTEA sa CBC režimom ili Rail Fence' },
          { tech: 'go', name: 'Tiger heš', text: 'otisak sadržaja' },
          { tech: 'go', name: 'TCP prenos', text: 'šalje fajl, veličinu i heš' },
        ],
      },
    },
  },
  {
    slug: 'helix',
    name: 'Helix',
    year: '2026',
    featured: false,
    kinds: ['mobile'],
    stack: ['typescript', 'react', 'expo', 'sqlite'],
    bus: 'SQLite',
    command: 'npx expo start',
    repo: `${GITHUB}/gym-helix`,
    copy: {
      en: {
        category: 'Mobile app',
        context: 'Open source',
        role: 'Design and development',
        short: 'A workout planner that works fully offline, with all data kept on the phone.',
        body: [
          'Helix plans strength training around a rotation of full-body workouts instead of fixed weekdays, so a missed day never breaks the plan. It suggests the next weight, handles deload weeks and draws progress charts.',
          'There is no account and no server. Everything sits in a SQLite database on the phone, with export for backup. The training rules are covered by unit tests, and the interface is in Serbian and English.',
        ],
        result: 'A complete training log that needs no internet and no account.',
        nodes: [
          { tech: 'expo', name: 'App', text: 'Expo Router screens in two languages' },
          {
            tech: 'typescript',
            name: 'Training rules',
            text: 'progression, rotation and deload, tested',
          },
          { tech: 'react', name: 'State', text: 'Redux Toolkit, saved between launches' },
          { tech: 'sqlite', name: 'Storage', text: 'all data stays on the phone' },
        ],
      },
      sr: {
        category: 'Mobilna aplikacija',
        context: 'Otvoren kod',
        role: 'Dizajn i razvoj',
        short: 'Planer treninga koji radi potpuno bez interneta, a svi podaci ostaju na telefonu.',
        body: [
          'Helix planira trening snage kroz rotaciju treninga za celo telo, a ne po fiksnim danima, pa propušten dan ne kvari plan. Predlaže sledeću kilažu, vodi računa o lakšim nedeljama i crta napredak.',
          'Nema naloga ni servera. Sve je u SQLite bazi na telefonu, uz izvoz za rezervnu kopiju. Pravila treninga su pokrivena testovima, a interfejs je na srpskom i engleskom.',
        ],
        result: 'Kompletan dnevnik treninga bez interneta i bez naloga.',
        nodes: [
          { tech: 'expo', name: 'Aplikacija', text: 'Expo Router ekrani na dva jezika' },
          {
            tech: 'typescript',
            name: 'Pravila treninga',
            text: 'progresija, rotacija i deload, testirano',
          },
          { tech: 'react', name: 'Stanje', text: 'Redux Toolkit, čuva se između pokretanja' },
          { tech: 'sqlite', name: 'Podaci', text: 'sve ostaje na telefonu' },
        ],
      },
    },
  },
  {
    slug: 'sporthub',
    name: 'SportHub',
    year: '2025',
    featured: false,
    kinds: ['web'],
    stack: ['typescript', 'nestjs', 'angular', 'postgresql', 'docker'],
    bus: 'HTTP · JWT',
    command: 'docker compose up',
    repo: `${GITHUB}/SportHub`,
    copy: {
      en: {
        category: 'Full-stack web app',
        context: 'Open source',
        role: 'Design and development',
        short: 'A web app for sports teams, with profiles, groups, schedules and announcements.',
        body: [
          'Players create profiles and join teams and groups. Teams keep their schedule in one place and post announcements for their members.',
          'The API is written in NestJS with TypeORM over PostgreSQL, and signs users in with Passport and JWT. The Angular client keeps its state in NgRx.',
        ],
        result: 'API, client and sign-in in one repository.',
        nodes: [
          { tech: 'angular', name: 'Angular client', text: 'profiles, teams, announcements' },
          { tech: 'nestjs', name: 'NestJS API', text: 'one module per part of the domain' },
          { tech: 'typescript', name: 'Sign-in', text: 'Passport with JWT' },
          { tech: 'postgresql', name: 'PostgreSQL', text: 'accessed through TypeORM' },
        ],
      },
      sr: {
        category: 'Full-stack web aplikacija',
        context: 'Otvoren kod',
        role: 'Dizajn i razvoj',
        short: 'Web aplikacija za sportske timove, sa profilima, grupama, rasporedom i objavama.',
        body: [
          'Igrači prave profile i ulaze u timove i grupe. Timovi na jednom mestu vode raspored i objavljuju novosti za svoje članove.',
          'API je napisan u NestJS-u sa TypeORM-om nad PostgreSQL-om, a prijava radi preko Passport-a i JWT-a. Angular klijent čuva stanje u NgRx-u.',
        ],
        result: 'API, klijent i prijava u jednom repozitorijumu.',
        nodes: [
          { tech: 'angular', name: 'Angular klijent', text: 'profili, timovi, objave' },
          { tech: 'nestjs', name: 'NestJS API', text: 'po jedan modul za svaki deo domena' },
          { tech: 'typescript', name: 'Prijava', text: 'Passport sa JWT-om' },
          { tech: 'postgresql', name: 'PostgreSQL', text: 'pristup kroz TypeORM' },
        ],
      },
    },
  },
  {
    slug: 'booksphere',
    name: 'BookSphere',
    year: '2026',
    featured: false,
    kinds: ['web'],
    stack: ['typescript', 'nodedotjs', 'express', 'react', 'neo4j', 'mongodb', 'redis'],
    bus: 'HTTP · WebSocket',
    command: 'docker compose up',
    repo: 'https://github.com/Aarass/BookSphere',
    copy: {
      en: {
        category: 'Full-stack web app',
        context: 'Team project',
        role: 'Contributor in a team of three',
        short: 'A social platform for readers, with recommendations, book clubs and live chat.',
        body: [
          'Readers get recommendations, join book clubs and talk in real time. The code lives in a teammate’s repository, and I worked on it as one of three contributors.',
          'Neo4j holds the graph behind recommendations, MongoDB stores documents and Redis handles fast, short-lived data. The API is written in Express and the client in React.',
        ],
        result: 'Three databases, each used for what it does best.',
        nodes: [
          { tech: 'react', name: 'Web client', text: 'React with Tailwind CSS' },
          { tech: 'express', name: 'REST API', text: 'controllers, services, repositories' },
          { tech: 'socketdotio', name: 'Live chat', text: 'one room per book club' },
          { tech: 'neo4j', name: 'Three databases', text: 'Neo4j, MongoDB and Redis' },
        ],
      },
      sr: {
        category: 'Full-stack web aplikacija',
        context: 'Timski projekat',
        role: 'Član tima od troje',
        short: 'Društvena mreža za čitaoce, sa preporukama, klubovima i četom uživo.',
        body: [
          'Čitaoci dobijaju preporuke, ulaze u čitalačke klubove i dopisuju se uživo. Kod je u repozitorijumu kolege iz tima, a na projektu nas je radilo troje.',
          'Neo4j čuva graf za preporuke, MongoDB dokumente, a Redis brze i kratkotrajne podatke. API je u Express-u, a klijent u React-u.',
        ],
        result: 'Tri baze, svaka za ono što radi najbolje.',
        nodes: [
          { tech: 'react', name: 'Web klijent', text: 'React sa Tailwind CSS-om' },
          { tech: 'express', name: 'REST API', text: 'kontroleri, servisi, repozitorijumi' },
          { tech: 'socketdotio', name: 'Čet uživo', text: 'po jedna soba za svaki klub' },
          { tech: 'neo4j', name: 'Tri baze', text: 'Neo4j, MongoDB i Redis' },
        ],
      },
    },
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)
export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug)
