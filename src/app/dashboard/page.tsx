'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Activity, Plus, TrendingUp, Clock, Zap, Award, MapPin, Calendar, Crown, ArrowLeft } from 'lucide-react';
import PaymentModal from '@/components/custom/payment-modal';
import { storage, Run } from '@/lib/storage';

export default function Dashboard() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [showAddRun, setShowAddRun] = useState(false);
  const [newRun, setNewRun] = useState({
    distance: '',
    duration: '',
    location: '',
  });

  useEffect(() => {
    const data = storage.getUserData();
    if (!data) {
      router.push('/');
    } else {
      setUserData(data);
    }
  }, [router]);

  const handleAddRun = () => {
    if (!newRun.distance || !newRun.duration) return;

    const distance = parseFloat(newRun.distance);
    const duration = parseFloat(newRun.duration);
    const pace = duration / distance;
    const calories = Math.round(distance * 65); // Estimativa simples

    const run: Run = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      distance,
      duration,
      pace,
      calories,
      location: newRun.location || undefined,
    };

    storage.addRun(run);
    setUserData(storage.getUserData());
    setShowAddRun(false);
    setNewRun({ distance: '', duration: '', location: '' });
  };

  const handlePaymentSuccess = () => {
    storage.updatePlan('premium');
    setUserData(storage.getUserData());
  };

  const isPremium = userData?.plan === 'premium';
  const canAddRun = isPremium || (userData?.runs?.length || 0) < 10;

  if (!userData) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Header */}
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/')}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">RunTrack</span>
              </div>
            </div>
            {!isPremium && (
              <button
                onClick={() => setIsPaymentOpen(true)}
                className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                <Crown className="w-4 h-4" />
                Upgrade Premium
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Olá, {userData.name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {isPremium ? (
              <span className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-orange-500" />
                Membro Premium
              </span>
            ) : (
              `Plano Free - ${10 - (userData.runs?.length || 0)} corridas restantes este mês`
            )}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {userData.totalRuns}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total de Corridas</div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {userData.totalDistance.toFixed(1)} km
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Distância Total</div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {userData.runs?.length > 0
                ? (userData.runs.reduce((acc: number, run: Run) => acc + run.pace, 0) / userData.runs.length).toFixed(2)
                : '0.00'}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Pace Médio (min/km)</div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {userData.runs?.length > 0
                ? Math.round(userData.runs.reduce((acc: number, run: Run) => acc + run.calories, 0))
                : 0}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Calorias Queimadas</div>
          </div>
        </div>

        {/* Add Run Button */}
        <div className="mb-8">
          {canAddRun ? (
            <button
              onClick={() => setShowAddRun(!showAddRun)}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Registrar Nova Corrida
            </button>
          ) : (
            <div className="bg-orange-50 dark:bg-orange-900/20 border-2 border-orange-200 dark:border-orange-800 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Crown className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Limite de corridas atingido
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Você atingiu o limite de 10 corridas do plano Free. Faça upgrade para Premium e registre corridas ilimitadas!
                  </p>
                  <button
                    onClick={() => setIsPaymentOpen(true)}
                    className="px-6 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
                  >
                    Assinar Premium
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Add Run Form */}
        {showAddRun && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg mb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Nova Corrida</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Distância (km)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={newRun.distance}
                  onChange={(e) => setNewRun({ ...newRun, distance: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-orange-500 dark:focus:border-orange-500 outline-none transition-colors"
                  placeholder="5.0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Duração (minutos)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={newRun.duration}
                  onChange={(e) => setNewRun({ ...newRun, duration: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-orange-500 dark:focus:border-orange-500 outline-none transition-colors"
                  placeholder="30"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Local (opcional)
                </label>
                <input
                  type="text"
                  value={newRun.location}
                  onChange={(e) => setNewRun({ ...newRun, location: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-orange-500 dark:focus:border-orange-500 outline-none transition-colors"
                  placeholder="Parque Ibirapuera"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleAddRun}
                disabled={!newRun.distance || !newRun.duration}
                className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Salvar Corrida
              </button>
              <button
                onClick={() => setShowAddRun(false)}
                className="px-6 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Recent Runs */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Corridas Recentes</h2>
          {userData.runs?.length > 0 ? (
            <div className="space-y-4">
              {userData.runs.slice(0, 10).map((run: Run) => (
                <div
                  key={run.id}
                  className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(run.date).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                    {run.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{run.location}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-6 text-right">
                    <div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">{run.distance} km</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Distância</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">{run.duration} min</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Tempo</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">{run.pace.toFixed(2)}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Pace</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Activity className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                Nenhuma corrida registrada ainda. Comece agora!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
