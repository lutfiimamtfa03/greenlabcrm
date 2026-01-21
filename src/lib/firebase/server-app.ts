import { getApps, initializeApp, getApp, App, credential } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { getFunctions } from 'firebase-admin/functions';

const ADMIN_APP_NAME = 'greenlab-crm-admin';

function getAdminApp(): App {
  // Check if the named app already exists to prevent re-initialization.
  const existingApp = getApps().find(app => app.name === ADMIN_APP_NAME);
  if (existingApp) {
    return existingApp;
  }

  // Determine projectId from environment variables, in order of preference.
  const projectId = process.env.FIREBASE_PROJECT_ID || 
                    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 
                    process.env.GCLOUD_PROJECT;

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  let cred;
  if (serviceAccountJson) {
    try {
      // If the service account key is provided, use it.
      const serviceAccount = JSON.parse(serviceAccountJson);
      cred = credential.cert(serviceAccount);
    } catch (error) {
      console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Falling back to Application Default Credentials.", error);
      cred = credential.applicationDefault();
    }
  } else {
    // Otherwise, use Application Default Credentials (common in GCP environments).
    cred = credential.applicationDefault();
  }

  return initializeApp({
    credential: cred,
    projectId: projectId, // Explicitly set the project ID
  }, ADMIN_APP_NAME);
}

// A helper function to get the Firebase admin services
export const getAdminServices = () => {
  const app = getAdminApp();
  return {
    app,
    auth: getAuth(app),
    firestore: getFirestore(app),
    storage: getStorage(app),
    functions: getFunctions(app),
  };
};

/**
 * Safely retrieves the backend Firebase Project ID from the initialized admin app.
 * @returns {string | undefined} The backend Project ID or undefined if not found.
 */
export function getBackendFirebaseProjectId(): string | undefined {
    try {
        const adminApp = getAdminApp();
        return adminApp.options.projectId;
    } catch (e) {
        console.error("Could not retrieve backend project ID:", e);
        return undefined;
    }
}
