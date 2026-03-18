import { PaymentConfig, PaymentSuccessResponse } from '../types';

// Declare Paystack inline variable available on window
declare global {
  interface Window {
    PaystackPop: any;
  }
}

const loadPaystackScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.PaystackPop) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const initializePaystack = async (config: PaymentConfig) => {
  const isLoaded = await loadPaystackScript();
  if (!isLoaded) {
    if (config.onError) {
      config.onError(new Error('Failed to load Paystack script'));
    }
    return;
  }

  // Use env variables passed by the host application
  const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || process.env.EXPO_PUBLIC_PAYSTACK_PUBLIC_KEY || '';

  if (!publicKey) {
    if (config.onError) {
      config.onError(new Error('Paystack public key is not configured'));
    }
    return;
  }

  const handler = window.PaystackPop.setup({
    key: publicKey,
    email: config.email,
    amount: config.amount,
    currency: config.currency || 'NGN',
    ref: config.reference || '' + Math.floor(Math.random() * 1000000000 + 1),
    metadata: config.metadata,
    callback: function (response: any) {
      if (config.onSuccess) {
        const successData: PaymentSuccessResponse = {
          reference: response.reference,
          transactionId: response.transaction,
          status: response.status,
          provider: 'paystack',
          message: response.message,
          raw: response,
        };
        config.onSuccess(successData);
      }
    },
    onClose: function () {
      if (config.onCancel) {
        config.onCancel();
      }
    },
  });

  handler.openIframe();
};
