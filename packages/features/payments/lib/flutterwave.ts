import { PaymentConfig, PaymentSuccessResponse } from '../types';

declare global {
  interface Window {
    FlutterwaveCheckout: any;
  }
}

const loadFlutterwaveScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.FlutterwaveCheckout) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.flutterwave.com/v3.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const initializeFlutterwave = async (config: PaymentConfig) => {
  const isLoaded = await loadFlutterwaveScript();
  if (!isLoaded) {
    if (config.onError) {
      config.onError(new Error('Failed to load Flutterwave script'));
    }
    return;
  }

  const publicKey = process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY || process.env.EXPO_PUBLIC_FLUTTERWAVE_PUBLIC_KEY || '';

  if (!publicKey) {
    if (config.onError) {
      config.onError(new Error('Flutterwave public key is not configured'));
    }
    return;
  }

  window.FlutterwaveCheckout({
    public_key: publicKey,
    tx_ref: config.reference || '' + Math.floor(Math.random() * 1000000000 + 1),
    amount: config.amount / 100, // Flutterwave takes main units (e.g. Naira), assuming config passes smallest unit (Kobo)
    currency: config.currency || 'NGN',
    payment_options: 'card, banktransfer, ussd',
    customer: {
      email: config.email,
    },
    meta: config.metadata,
    customizations: {
      title: 'Payment',
      description: 'Checkout',
      logo: '', // Let consumer define logo via config ideally
    },
    callback: function (data: any) {
      if (config.onSuccess) {
        const successData: PaymentSuccessResponse = {
          reference: data.tx_ref,
          transactionId: data.transaction_id,
          status: data.status,
          provider: 'flutterwave',
          raw: data,
        };
        config.onSuccess(successData);
      }
    },
    onclose: function () {
      if (config.onCancel) {
        config.onCancel();
      }
    },
  });
};
