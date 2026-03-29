const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080/api/v1";

function isAuthExpiredError(message: string): boolean {
  return /auth\s*expired|token\s*expired|session\s*expired/i.test(message);
}

function logoutAndRedirect(): void {
  localStorage.removeItem("jwt");
  window.location.replace("/");
}

export type ApiFetchOptions = RequestInit & {
  auth?: boolean;
};

export async function apiFetch(input: string, options: ApiFetchOptions = {}): Promise<Response> {
  const { auth = true, headers, ...rest } = options;
  const requestHeaders: Record<string, string> = {
    ...(headers as Record<string, string> | undefined),
  };

  if (auth) {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      requestHeaders.Authorization = `Bearer ${jwt}`;
    }
  }

  const url = input.startsWith("http") ? input : `${API_BASE}${input.startsWith("/") ? "" : "/"}${input}`;
  const res = await fetch(url, {
    ...rest,
    headers: requestHeaders,
  });

  if (!res.ok && auth) {
    const clone = res.clone();
    const bodyText = await clone.text();
    if ((res.status === 401 || res.status === 403) && !isAuthExpiredError(bodyText)) {
      logoutAndRedirect();
    }
  }

  return res;
}
