// src/firebase/config.ts
export const firebaseConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Simple validation to ensure developers set the required environment variables.
if (
  !firebaseConfig.projectId ||
  !firebaseConfig.appId ||
  !firebaseConfig.apiKey ||
  !firebaseConfig.authDomain
) {
  console.error(
    'Firebase config is not set. Please create a .env.local file and add the required NEXT_PUBLIC_FIREBASE_* variables.'
  );
}
