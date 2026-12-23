import type { User } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";

/**
 * Creates or updates the user's Firestore document at `users/{uid}`
 * storing only uid, name, email, createdAt, and updatedAt.
 */
export async function syncUserProfile(
  user: User,
  displayNameOverride?: string
): Promise<void> {
  if (!isFirebaseConfigured()) return;

  const db = getFirebaseDb();
  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);

  const name =
    displayNameOverride?.trim() || user.displayName?.trim() || "";
  const email = user.email ?? "";

  if (!snapshot.exists()) {
    await setDoc(
      userRef,
      {
        uid: user.uid,
        name,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return;
  }

  await setDoc(
    userRef,
    {
      uid: user.uid,
      name,
      email,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
