'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Play, Zap, TrendingUp, Award, Check, ArrowRight, Activity, MapPin, Clock } from 'lucide-react';
import PaymentModal from '@/components/custom/payment-modal';
import { storage } from '@/lib/storage';

export default function Home() {
  const router = useRouter();
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const data = storage.getUserData();
    setUserData(data);
  }, []);

  const handleGetStarted = () => {
    if (!userData) {
      // Inicializar usuário demo
      storage.initUser('Runner', 'runner@example.com');
    }
    router.push('/dashboard');
  };

  const handleUpgrade = () => {
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = () => {
    storage.updatePlan('premium');
    setUserData(storage.getUserData());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Header/Navbar */}
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">RunTrack</span>
            </div>
            <button
              onClick={handleGetStarted}
              className="px-6 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              {userData ? 'Dashboard' : 'Começar Grátis'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full text-orange-600 dark:text-orange-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            App #1 para Corredores
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Transforme suas corridas em
            <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent"> conquistas</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Registre, analise e melhore seu desempenho. O app completo para quem leva a corrida a sério.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleGetStarted}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Começar Grátis
            </button>
            <button
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-orange-500 dark:hover:border-orange-500 transition-all duration-200"
            >
              Ver Planos
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">50k+</div>
            <div className="text-gray-600 dark:text-gray-400">Corredores Ativos</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">2M+</div>
            <div className="text-gray-600 dark:text-gray-400">Corridas Registradas</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">4.9★</div>
            <div className="text-gray-600 dark:text-gray-400">Avaliação Média</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tudo que você precisa
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Funcionalidades pensadas para melhorar sua performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Tracking em Tempo Real
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Registre distância, tempo, pace e calorias de cada corrida
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Análise de Performance
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Gráficos e estatísticas detalhadas da sua evolução
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Rotas Personalizadas
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Salve e compartilhe suas rotas favoritas
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Metas e Conquistas
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Defina objetivos e desbloqueie conquistas
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-pink-600 dark:text-pink-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Histórico Completo
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Acesse todas as suas corridas anteriores
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Planos de Treino
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Treinos personalizados para seus objetivos
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Escolha seu plano
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Comece grátis e evolua quando quiser
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Plano Free */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border-2 border-gray-200 dark:border-gray-700">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Plano Free</h3>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-1">R$ 0</div>
              <div className="text-gray-600 dark:text-gray-400">Para sempre</div>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                Até 10 corridas/mês
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                Estatísticas básicas
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                Histórico de 30 dias
              </li>
              <li className="flex items-center gap-2 text-gray-400 dark:text-gray-600">
                <X className="w-5 h-5" />
                Análise avançada
              </li>
              <li className="flex items-center gap-2 text-gray-400 dark:text-gray-600">
                <X className="w-5 h-5" />
                Planos de treino
              </li>
            </ul>
            <button
              onClick={handleGetStarted}
              className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              Começar Grátis
            </button>
          </div>

          {/* Plano Premium */}
          <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-semibold">
              Popular
            </div>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Plano Premium</h3>
              <div className="text-4xl font-bold text-white mb-1">R$ 49,99</div>
              <div className="text-orange-100">por mês</div>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-white">
                <Check className="w-5 h-5" />
                Corridas ilimitadas
              </li>
              <li className="flex items-center gap-2 text-white">
                <Check className="w-5 h-5" />
                Análise avançada completa
              </li>
              <li className="flex items-center gap-2 text-white">
                <Check className="w-5 h-5" />
                Histórico ilimitado
              </li>
              <li className="flex items-center gap-2 text-white">
                <Check className="w-5 h-5" />
                Planos de treino personalizados
              </li>
              <li className="flex items-center gap-2 text-white">
                <Check className="w-5 h-5" />
                Suporte prioritário
              </li>
            </ul>
            <button
              onClick={handleUpgrade}
              className="w-full py-3 bg-white text-orange-600 font-semibold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
            >
              Assinar Premium
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>© 2024 RunTrack. Todos os direitos reservados.</p>
            <p className="text-sm mt-2">Desenvolvido para corredores apaixonados 🏃‍♂️</p>
          </div>
        </div>
      </footer>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

function X({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
