export type User = {
  id: string;
  email: string;
  created_at: string;
};

export type AuthSession = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  expires_at?: number;
  user: User;
} | null;

export type AuthState = {
  user: User | null;
  session: AuthSession;
  loading: boolean;
};
