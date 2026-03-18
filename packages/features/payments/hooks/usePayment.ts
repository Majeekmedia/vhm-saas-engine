import { useState, useCallback } from 'react';
import { PaymentConfig } from '../types';
import { initializePaystack } from '../lib/paystack';
import { initializeFlutterwave } from '../lib/flutterwave';

export const usePayment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initializePayment = useCallback(async (config: PaymentConfig) => {
    setLoading(true);
    setError(null);

    // Wrap the config callbacks to handle loading state appropriately
    const wrappedConfig: PaymentConfig = {
      ...config,
      onSuccess: (response) => {
        setLoading(false);
        if (config.onSuccess) {
          config.onSuccess(response);
        }
      },
      onCancel: () => {
        setLoading(false);
        if (config.onCancel) {
          config.onCancel();
        }
      },
      onError: (err) => {
        setLoading(false);
        setError(err.message);
        if (config.onError) {
          config.onError(err);
        }
      },
    };

    try {
      if (wrappedConfig.provider === 'paystack') {
        await initializePaystack(wrappedConfig);
      } else if (wrappedConfig.provider === 'flutterwave') {
        await initializeFlutterwave(wrappedConfig);
      } else {
        throw new Error(`Unsupported payment provider: ${wrappedConfig.provider}`);
      }
    } catch (err: any) {
      setLoading(false);
      setError(err.message || 'Payment initialization failed');
      if (wrappedConfig.onError) {
        wrappedConfig.onError(err instanceof Error ? err : new Error(String(err)));
      }
    }
  }, []);

  return {
    initializePayment,
    loading,
    error,
  };
};
