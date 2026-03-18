/**
 * @vhm/payments
 * 
 * Reusable Payments Feature Module supporting Nigerian gateways (Paystack, Flutterwave).
 * 
 * Example Usage:
 * =======================
 * import { PricingCard, CheckoutButton, PaymentConfig, PricingPlan } from '@vhm/payments';
 * 
 * const samplePlan: PricingPlan = {
 *   id: 'pro',
 *   title: 'Pro Plan',
 *   price: '15,000',
 *   currencySymbol: '₦',
 *   period: '/month',
 *   description: 'Perfect for growing businesses.',
 *   isPopular: true,
 *   features: [
 *     { name: 'Unlimited Projects', included: true },
 *     { name: 'Priority Support', included: true },
 *     { name: 'Custom Domain', included: false }
 *   ]
 * };
 * 
 * const paymentConfig: PaymentConfig = {
 *   provider: 'paystack',
 *   amount: 1500000, // 15,000 NGN in kobo
 *   email: 'customer@example.com',
 *   reference: `pro_plan_${Date.now()}`,
 *   metadata: { planId: 'pro' },
 *   onSuccess: (response) => console.log('Payment success', response),
 *   onCancel: () => console.log('Payment cancelled'),
 *   onError: (error) => console.error('Payment error', error)
 * };
 * 
 * export default function PricingPage() {
 *   return (
 *     <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
 *       <PricingCard 
 *         plan={samplePlan} 
 *         actionButton={
 *           <CheckoutButton config={paymentConfig} className="w-full">
 *             Subscribe Now
 *           </CheckoutButton>
 *         } 
 *       />
 *     </div>
 *   );
 * }
 * =======================
 */

export * from './components/CheckoutButton';
export * from './components/PricingCard';
export * from './hooks/usePayment';
export * from './lib/paystack';
export * from './lib/flutterwave';
export * from './types';
