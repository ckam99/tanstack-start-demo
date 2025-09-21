export type ResponseResult<T> = {
  total: number;
  result: T;
};
export interface FetchOptions extends RequestInit {
  token?: string | null;
  body?: any;
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
}

export const axios = {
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

export class ApiError extends Error {
  public status: number;
  public data?: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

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

  let baseUrl = process.env.API_URL || "";
  if (!url.startsWith("/")) baseUrl += "/";
  baseUrl = `${baseUrl}${url}`;

  console.log("API_URL axios", baseUrl);

  const response = await fetch(baseUrl, {
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
    ...rest,
  });

  let responseData: any = null;

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");

  if (response.status !== 204 && isJson) {
    try {
      responseData = await response.json();
    } catch (err) {
      responseData = null;
    }
  }

  if (!response.ok) {
    const message = responseData?.message || "Erreur API inconnue";
    throw new ApiError(message, response.status, responseData);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return responseData as T;
}
