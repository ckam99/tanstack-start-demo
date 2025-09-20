
export interface FetchOptions extends RequestInit {
  token?: string | null;
  body?: any;
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
}

export const Fetch = {
  get: <T>(url: string, options: FetchOptions = {}): Promise<T> =>
    fetcher<T>(url, { ...options, method: "GET" }),
  post: <T>(url: string, options: FetchOptions = {}): Promise<T> =>
    fetcher<T>(url, { ...options, method: "POST" }),
  put: <T>(url: string, options: FetchOptions = {}): Promise<T> =>
    fetcher<T>(url, { ...options, method: "PUT" }),
  patch: <T>(url: string, options: FetchOptions = {}): Promise<T> =>
    fetcher<T>(url, { ...options, method: "PATCH" }),
  delete: <T>(url: string, options: FetchOptions = {}): Promise<T> =>
    fetcher<T>(url, { ...options, method: "DELETE" }),
};

 async function fetcher<T = any>(
  url: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, body, headers, ...rest } = options;

  const finalHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...(headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const response = await fetch(url, {
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
    ...rest,
  });

  return response.json();
}
