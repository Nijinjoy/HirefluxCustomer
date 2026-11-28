export type GoogleProfile = {
  name: string;
  email: string;
  photoUrl?: string;
};

export class GoogleSignInNotConfiguredError extends Error {
  constructor() {
    super('Google sign-in is not set up yet.');
    this.name = 'GoogleSignInNotConfiguredError';
  }
}

export async function signInWithGoogle(): Promise<GoogleProfile> {
  throw new GoogleSignInNotConfiguredError();
}
