export interface Register {
  name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  data: {
    name: string;
    email: string;
    bio: string | null;
    avatar: { url: string; alt: string } | null;
    banner: { url: string; alt: string } | null;
    venueManager: boolean;
  };
  meta: Record<string, never>;
}

export interface Login {
  email: string;
  password: string;
}

export interface LoginResponse {
  data: {
    name: string;
    email: string;
    avatar: { url: string; alt: string } | null;
    banner: { url: string; alt: string } | null;
    accessToken: string;
  };
  meta: Record<string, never>;
}

export type User = Omit<LoginResponse['data'], 'accessToken'>;
