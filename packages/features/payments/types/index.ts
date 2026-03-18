export type PaymentProvider = 'paystack' | 'flutterwave';

export interface PaymentConfig {
  provider: PaymentProvider;
  amount: number; // In the smallest currency unit (e.g., kobo for NGN)
  currency?: string; // Default: 'NGN'
  email: string;
  reference?: string;
  metadata?: Record<string, any>;
  onSuccess?: (response: PaymentSuccessResponse) => void;
  onCancel?: () => void;
  onError?: (error: Error) => void;
}

export interface PaymentSuccessResponse {
  reference: string;
  transactionId?: string;
  status: string;
  provider: PaymentProvider;
  message?: string;
  raw?: any;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: string;
  currencySymbol?: string;
  period?: string; // e.g., '/month', '/year'
  description?: string;
  features: Array<{
    name: string;
    included: boolean;
  }>;
  isPopular?: boolean;
}
