// Sistema de persistência local para o app de corrida

export interface Run {
  id: string;
  date: string;
  distance: number; // em km
  duration: number; // em minutos
  pace: number; // min/km
  calories: number;
  location?: string;
}

export interface UserData {
  name: string;
  email: string;
  plan: 'free' | 'premium';
  runs: Run[];
  totalDistance: number;
  totalRuns: number;
}

const STORAGE_KEY = 'runtrack_user_data';

export const storage = {
  // Salvar dados do usuário
  saveUserData(data: UserData): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  },

  // Carregar dados do usuário
  getUserData(): UserData | null {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    }
    return null;
  },

  // Adicionar nova corrida
  addRun(run: Run): void {
    const userData = this.getUserData();
    if (userData) {
      userData.runs.unshift(run);
      userData.totalDistance += run.distance;
      userData.totalRuns += 1;
      this.saveUserData(userData);
    }
  },

  // Atualizar plano
  updatePlan(plan: 'free' | 'premium'): void {
    const userData = this.getUserData();
    if (userData) {
      userData.plan = plan;
      this.saveUserData(userData);
    }
  },

  // Inicializar usuário
  initUser(name: string, email: string): void {
    const userData: UserData = {
      name,
      email,
      plan: 'free',
      runs: [],
      totalDistance: 0,
      totalRuns: 0,
    };
    this.saveUserData(userData);
  },

  // Limpar dados
  clearData(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  },
};
