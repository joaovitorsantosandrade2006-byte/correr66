'use client';

import { useState } from 'react';
import { X, CreditCard, Smartphone, Check } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PaymentModal({ isOpen, onClose, onSuccess }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit' | 'debit' | null>(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePayment = () => {
    setProcessing(true);
    // Simular processamento de pagamento
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setSuccess(false);
        setPaymentMethod(null);
      }, 2000);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Pagamento Confirmado!
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Bem-vindo ao plano Premium 🎉
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Assinar Plano Premium
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              R$ 49,99/mês - Cancele quando quiser
            </p>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => setPaymentMethod('pix')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 ${
                  paymentMethod === 'pix'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                }`}
              >
                <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900 dark:text-gray-100">PIX</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Pagamento instantâneo</div>
                </div>
                {paymentMethod === 'pix' && (
                  <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                )}
              </button>

              <button
                onClick={() => setPaymentMethod('credit')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 ${
                  paymentMethod === 'credit'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                }`}
              >
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900 dark:text-gray-100">Cartão de Crédito</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Parcelamento disponível</div>
                </div>
                {paymentMethod === 'credit' && (
                  <Check className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                )}
              </button>

              <button
                onClick={() => setPaymentMethod('debit')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 ${
                  paymentMethod === 'debit'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700'
                }`}
              >
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/40 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900 dark:text-gray-100">Cartão de Débito</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Débito em conta</div>
                </div>
                {paymentMethod === 'debit' && (
                  <Check className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                )}
              </button>
            </div>

            <button
              onClick={handlePayment}
              disabled={!paymentMethod || processing}
              className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {processing ? 'Processando...' : 'Confirmar Pagamento'}
            </button>

            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
              Pagamento seguro e criptografado
            </p>
          </>
        )}
      </div>
    </div>
  );
}
