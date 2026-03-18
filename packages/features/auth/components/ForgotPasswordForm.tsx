import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export const ForgotPasswordForm = ({ onBack, redirectTo }: { onBack?: () => void, redirectTo?: string }) => {
  const { resetPassword, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const { error: resetError } = await resetPassword(email, redirectTo);
    
    if (resetError) {
      setError(resetError.message);
    } else {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-100 text-center">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">Check Your Email</h2>
        <p className="text-gray-600 mb-6">
          If an account exists for {email}, we've sent instructions to reset your password.
        </p>
        {onBack && (
          <button
            onClick={onBack}
            className="text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            Return to login
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-100">
      <h2 className="text-2xl font-semibold mb-2 text-gray-900">Reset Password</h2>
      <p className="text-sm text-gray-600 mb-6">
        Enter your email address and we'll send you a link to reset your password.
      </p>
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="reset-email">
            Email
          </label>
          <input
            id="reset-email"
            type="email"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {loading ? 'Sending link...' : 'Send Reset Link'}
        </button>

        {onBack && (
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={onBack}
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Back to login
            </button>
          </div>
        )}
      </form>
    </div>
  );
};
