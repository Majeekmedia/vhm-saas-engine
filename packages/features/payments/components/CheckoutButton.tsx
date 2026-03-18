import React from 'react';
import { usePayment } from '../hooks/usePayment';
import { PaymentConfig } from '../types';

interface CheckoutButtonProps {
  config: PaymentConfig;
  className?: string;
  children?: React.ReactNode;
}

export const CheckoutButton: React.FC<CheckoutButtonProps> = ({ config, className = '', children }) => {
  const { initializePayment, loading } = usePayment();

  const handleCheckout = () => {
    initializePayment(config);
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className={`px-4 py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors ${className}`}
    >
      {loading ? 'Processing...' : children || 'Checkout'}
    </button>
  );
};
