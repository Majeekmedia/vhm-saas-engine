import React from 'react';
import { Check, X } from 'lucide-react';
import { PricingPlan } from '../types';

interface PricingCardProps {
  plan: PricingPlan;
  actionButton: React.ReactNode;
  className?: string;
}

export const PricingCard: React.FC<PricingCardProps> = ({ plan, actionButton, className = '' }) => {
  return (
    <div
      className={`relative flex flex-col p-8 bg-white border ${
        plan.isPopular ? 'border-blue-500 ring-1 ring-blue-500 shadow-md' : 'border-gray-200 shadow-sm'
      } rounded-2xl ${className}`}
    >
      {plan.isPopular && (
        <div className="absolute top-0 right-0 -mr-1 -mt-4 w-full flex justify-end">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-100">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900">{plan.title}</h3>
        {plan.description && (
          <p className="mt-2 text-sm text-gray-500">{plan.description}</p>
        )}
      </div>

      <div className="mb-6 flex items-baseline text-gray-900">
        <span className="text-4xl font-extrabold tracking-tight">
          {plan.currencySymbol || '$'}
          {plan.price}
        </span>
        {plan.period && (
          <span className="ml-1 text-xl font-medium text-gray-500">{plan.period}</span>
        )}
      </div>

      <ul className="flex-1 space-y-4 mb-8">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <div className="flex-shrink-0">
              {feature.included ? (
                <Check className="h-5 w-5 text-green-500" aria-hidden="true" />
              ) : (
                <X className="h-5 w-5 text-gray-300" aria-hidden="true" />
              )}
            </div>
            <p
              className={`ml-3 text-sm ${
                feature.included ? 'text-gray-700' : 'text-gray-400 line-through'
              }`}
            >
              {feature.name}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        {actionButton}
      </div>
    </div>
  );
};
