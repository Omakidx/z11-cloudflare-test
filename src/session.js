/** The only account is a made-up test account, so the session protects nothing and holds no secret. */
export async function fingerprint(email, password) {
  const bytes = new TextEncoder().encode(`${email.trim().toLowerCase()}\n${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function canLogIn(email, password, account) {
  if (typeof email !== "string" || typeof password !== "string") return false;
  return (await fingerprint(email, password)) === account;
}

export const startSession = () => "session=active; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=3600";
export const endSession = () => "session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";

export const hasSession = (request) =>
  (request.headers.get("cookie") ?? "").split(/;\s*/).includes("session=active");
