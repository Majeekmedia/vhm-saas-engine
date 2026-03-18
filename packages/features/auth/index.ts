// Export components
export * from './components/LoginForm';
export * from './components/RegisterForm';
export * from './components/ForgotPasswordForm';
export * from './components/ResetPasswordForm';

// Export hooks
export * from './hooks/useAuth';

// Export types
export * from './types';

// Export utils
export * from './utils';

// Export config / client if needed downstream
export { supabase } from './lib/supabase';
