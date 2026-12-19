import { auth, currentUser } from "@clerk/nextjs/server";

function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export async function requireUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}

export async function isAdmin(): Promise<boolean> {
  const { userId } = await auth();
  if (!userId) return false;

  const user = await currentUser();
  if (!user) return false;

  const primary = user.emailAddresses.find(
    (email) => email.id === user.primaryEmailAddressId
  );
  const email = (primary ?? user.emailAddresses[0])?.emailAddress.toLowerCase();
  return email ? adminEmails().includes(email) : false;
}

export async function getCurrentUserProfile(): Promise<{
  userId: string;
  name: string;
  email: string;
} | null> {
  const { userId } = await auth();
  if (!userId) return null;

  const user = await currentUser();
  if (!user) return null;

  const primary = user.emailAddresses.find(
    (email) => email.id === user.primaryEmailAddressId
  );
  const email = (primary ?? user.emailAddresses[0])?.emailAddress ?? "";
  const name =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    user.username ||
    email;

  return { userId, name, email };
}
