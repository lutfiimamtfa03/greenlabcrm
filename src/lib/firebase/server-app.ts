import { App, getApps, initializeApp, cert, applicationDefault } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";
import { getFunctions } from "firebase-admin/functions";
import fs from "node:fs";

const ADMIN_APP_NAME = "greenlab-crm-admin";

function getProjectId() {
  return (
    process.env.FIREBASE_PROJECT_ID ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
    process.env.GCLOUD_PROJECT ||
    ""
  );
}

function getServiceAccountFromEnv(): any | null {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (json) return JSON.parse(json);

  const path = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  if (path && fs.existsSync(path)) {
    return JSON.parse(fs.readFileSync(path, "utf8"));
  }

  return null;
}

function getAdminApp(): App {
  const existing = getApps().find((a) => a.name === ADMIN_APP_NAME);
  if (existing) return existing;

  const projectId = getProjectId();
  const sa = getServiceAccountFromEnv();

  if (sa) {
    return initializeApp(
      { credential: cert(sa), projectId },
      ADMIN_APP_NAME
    );
  }

  // terakhir: kalau kamu beneran di environment GCP yang punya ADC
  return initializeApp(
    { credential: applicationDefault(), projectId },
    ADMIN_APP_NAME
  );
}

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

export function getBackendFirebaseProjectId(): string | null {
  try {
    const app = getAdminApp();
    return (app.options.projectId as string) || null;
  } catch {
    return null;
  }
}
