import type { CookieOptions, Response } from "express";

const SESSION_COOKIE_NAME = "session_id";

const sessionCookieOptions = {
  path: "/",
  httpOnly: true,
  secure: true,
  sameSite: "lax",
} satisfies CookieOptions;

type CookieSession = {
  token: string;
  expires_at: string;
};

export function setSessionCookie(
  response: Response,
  session: CookieSession,
): void {
  const expirationDate = new Date(session.expires_at);
  
  const combinedOptions = {
    ...sessionCookieOptions,
    expires: expirationDate,
  };

  response.cookie(SESSION_COOKIE_NAME, session.token, combinedOptions);
}

export function clearSessionCookie(response: Response): void {
  response.clearCookie(SESSION_COOKIE_NAME, sessionCookieOptions);
}
