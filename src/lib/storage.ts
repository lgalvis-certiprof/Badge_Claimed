interface User {
  id: string;
  firstName: string;
  lastName: string;
  country: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}

interface Session {
  token: string;
  userId: string;
  remember: boolean;
  lastActiveAt: number;
}

interface Earner {
  id: string;
  name: string;
  badgeName: string;
  lastChanged: string;
  status: 'Pending' | 'Accepted' | 'Shared';
}

interface KPIs {
  issued: number;
  accepted: number;
  shared: number;
  pending: number;
}

const APP_VERSION = 'v1';
const STORAGE_KEYS = {
  VERSION: 'app.version',
  USERS: 'app.users',
  SESSION: 'app.session',
  I18N: 'app.i18n',
  EARNERS: 'app.earners',
  KPIS: 'app.kpis',
  SIDEBAR: 'app.sidebar'
};

// Mock data
const mockEarners: Earner[] = [
  { id: '1', name: 'Eduardo Hernandez', badgeName: 'Scrum Foundation Professional Certification - SFPC™ (2025)', lastChanged: 'Sep 11, 2025', status: 'Pending' },
  { id: '2', name: 'Casey Riffel', badgeName: 'Scrum Foundation Professional Certification - SFPC™ (2025)', lastChanged: 'Sep 11, 2025', status: 'Pending' },
  { id: '3', name: 'Sandra Cifuentes', badgeName: 'Leadership', lastChanged: 'Sep 11, 2025', status: 'Pending' },
  { id: '4', name: 'Francisco Robles', badgeName: 'Scrum Foundation Professional Certification - SFPC™ (2025)', lastChanged: 'Sep 11, 2025', status: 'Pending' },
  { id: '5', name: 'Maria Garcia', badgeName: 'ISO 17025 – Especialista en Validación de Métodos Analíticos', lastChanged: 'Sep 10, 2025', status: 'Accepted' },
  { id: '6', name: 'Carlos Rodriguez', badgeName: 'Auditor Líder Internacional ISO - 17025', lastChanged: 'Sep 9, 2025', status: 'Shared' },
  { id: '7', name: 'Ana Martinez', badgeName: 'ISO 22000 – Experto en implementación de HACCP y PRP', lastChanged: 'Sep 8, 2025', status: 'Accepted' },
  { id: '8', name: 'Luis Fernandez', badgeName: 'Project Management Professional', lastChanged: 'Sep 7, 2025', status: 'Pending' },
  { id: '9', name: 'Carmen Lopez', badgeName: 'Digital Marketing Specialist', lastChanged: 'Sep 6, 2025', status: 'Shared' },
  { id: '10', name: 'Miguel Torres', badgeName: 'Cybersecurity Fundamentals', lastChanged: 'Sep 5, 2025', status: 'Accepted' },
  { id: '11', name: 'Laura Sanchez', badgeName: 'Data Analytics Professional', lastChanged: 'Sep 4, 2025', status: 'Pending' },
  { id: '12', name: 'Diego Morales', badgeName: 'Cloud Architecture Certification', lastChanged: 'Sep 3, 2025', status: 'Shared' },
  { id: '13', name: 'Isabella Rivera', badgeName: 'UX/UI Design Specialist', lastChanged: 'Sep 2, 2025', status: 'Accepted' },
  { id: '14', name: 'Roberto Vargas', badgeName: 'DevOps Engineering', lastChanged: 'Sep 1, 2025', status: 'Pending' },
  { id: '15', name: 'Sofia Castro', badgeName: 'Business Intelligence Analyst', lastChanged: 'Aug 31, 2025', status: 'Shared' },
  { id: '16', name: 'Andres Herrera', badgeName: 'Machine Learning Fundamentals', lastChanged: 'Aug 30, 2025', status: 'Accepted' },
  { id: '17', name: 'Valeria Jimenez', badgeName: 'Quality Assurance Professional', lastChanged: 'Aug 29, 2025', status: 'Pending' },
  { id: '18', name: 'Javier Ruiz', badgeName: 'Blockchain Technology Specialist', lastChanged: 'Aug 28, 2025', status: 'Shared' },
  { id: '19', name: 'Camila Vega', badgeName: 'Financial Risk Management', lastChanged: 'Aug 27, 2025', status: 'Accepted' },
  { id: '20', name: 'Sebastian Ortega', badgeName: 'Artificial Intelligence Ethics', lastChanged: 'Aug 26, 2025', status: 'Pending' }
];

const mockKPIs: KPIs = {
  issued: 1115,
  accepted: 473,
  shared: 172,
  pending: 642
};

export const storage = {
  initializeApp(): void {
    const version = localStorage.getItem(STORAGE_KEYS.VERSION);
    if (version !== APP_VERSION) {
      // Clear old data if version changed
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      });
      localStorage.setItem(STORAGE_KEYS.VERSION, APP_VERSION);
      
      // Initialize with mock data
      localStorage.setItem(STORAGE_KEYS.EARNERS, JSON.stringify(mockEarners));
      localStorage.setItem(STORAGE_KEYS.KPIS, JSON.stringify(mockKPIs));
      localStorage.setItem(STORAGE_KEYS.I18N, JSON.stringify({ lang: 'es' }));
    }
  },

  // Users
  getUsers(): User[] {
    try {
      const users = localStorage.getItem(STORAGE_KEYS.USERS);
      return users ? JSON.parse(users) : [];
    } catch (error) {
      console.warn('Failed to parse users from localStorage, initializing empty array');
      return [];
    }
  },

  saveUser(user: User): void {
    try {
      const users = this.getUsers();
      const index = users.findIndex(u => u.id === user.id);
      if (index >= 0) {
        users[index] = user;
      } else {
        users.push(user);
      }
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (error) {
      console.error('Failed to save user to localStorage:', error);
    }
  },

  // Session
  getSession(): Session | null {
    const sessionData = localStorage.getItem(STORAGE_KEYS.SESSION) || sessionStorage.getItem(STORAGE_KEYS.SESSION);
    return sessionData ? JSON.parse(sessionData) : null;
  },

  saveSession(session: Session): void {
    const storage = session.remember ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  },

  clearSession(): void {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  },

  // Language
  getLanguage(): string {
    const i18nData = localStorage.getItem(STORAGE_KEYS.I18N);
    return i18nData ? JSON.parse(i18nData).lang : 'es';
  },

  setLanguage(lang: string): void {
    localStorage.setItem(STORAGE_KEYS.I18N, JSON.stringify({ lang }));
  },

  // Earners
  getEarners(): Earner[] {
    const earners = localStorage.getItem(STORAGE_KEYS.EARNERS);
    return earners ? JSON.parse(earners) : mockEarners;
  },

  // KPIs
  getKPIs(): KPIs {
    const kpis = localStorage.getItem(STORAGE_KEYS.KPIS);
    return kpis ? JSON.parse(kpis) : mockKPIs;
  },

  // Sidebar state
  getSidebarCollapsed(): boolean {
    const sidebarState = localStorage.getItem(STORAGE_KEYS.SIDEBAR);
    return sidebarState ? JSON.parse(sidebarState).collapsed : false;
  },

  setSidebarCollapsed(collapsed: boolean): void {
    localStorage.setItem(STORAGE_KEYS.SIDEBAR, JSON.stringify({ collapsed }));
    // Notify listeners in the same tab
    window.dispatchEvent(new CustomEvent('sidebar:collapsed-changed', { detail: { collapsed } }));
  }
};