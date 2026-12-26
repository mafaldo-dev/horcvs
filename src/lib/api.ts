export const API_BASE = import.meta.env.VITE_API_URL;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function getToken(): string | null {
  return localStorage.getItem("gs_token");
}

interface RequestOptions extends RequestInit {
  auth?: boolean;
}

/**
 * Faz requisições para a API.
 *
 * Suporta automaticamente:
 * - JSON
 * - FormData / upload de arquivos
 */
async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { auth = true, headers, ...rest } = options;

  const finalHeaders: Record<string, string> = {
    ...(headers as Record<string, string> | undefined),
  };

  const isFormData = rest.body instanceof FormData;

  /**
   * IMPORTANTE:
   *
   * FormData:
   * NÃO definir Content-Type manualmente.
   *
   * O navegador precisa gerar:
   *
   * multipart/form-data; boundary=----
   *
   * JSON:
   * Content-Type application/json
   */
  if (rest.body && !isFormData && !finalHeaders["Content-Type"]) {
    finalHeaders["Content-Type"] = "application/json";
  }

  const token = getToken();

  if (auth && token) {
    finalHeaders["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: finalHeaders,
  });

  // Respostas de arquivo são tratadas por api.raw()
  const contentType = res.headers.get("content-type") || "";

  const data = contentType.includes("application/json")
    ? await res.json()
    : null;

  if (!res.ok) {
    console.error("❌ API ERROR:", {
      status: res.status,
      statusText: res.statusText,
      path,
      response: data,
    });

    let message = "Erro inesperado.";

    if (Array.isArray(data?.detail)) {
      message = data.detail
        .map((err: any) => {
          const location = err.loc?.join(" → ") || "unknown";
          return `${location}: ${err.msg}`;
        })
        .join(" | ");
    } else {
      message =
        data?.detail ||
        data?.error ||
        data?.message ||
        "Erro inesperado.";
    }

    throw new ApiError(message, res.status);
  }

  return data as T;
}

export const api = {
  get: <T>(
    path: string,
    options?: RequestOptions
  ) =>
    request<T>(path, {
      ...options,
      method: "GET",
    }),

  post: <T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ) =>
    request<T>(path, {
      ...options,
      method: "POST",
      body:
        body instanceof FormData
          ? body
          : body !== undefined
            ? JSON.stringify(body)
            : undefined,
    }),

  patch: <T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ) =>
    request<T>(path, {
      ...options,
      method: "PATCH",
      body:
        body instanceof FormData
          ? body
          : body !== undefined
            ? JSON.stringify(body)
            : undefined,
    }),

  delete: <T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ) =>
    request<T>(path, {
      ...options,
      method: "DELETE",
      body:
        body instanceof FormData
          ? body
          : body !== undefined
            ? JSON.stringify(body)
            : undefined,
    }),

  /**
   * Para respostas binárias (download de vídeo).
   * Devolve o Response cru.
   */
  async raw(
    path: string,
    options: RequestOptions = {}
  ): Promise<Response> {
    const { auth = true, headers, ...rest } = options;

    const finalHeaders: Record<string, string> = {
      ...(headers as Record<string, string> | undefined),
    };

    const isFormData = rest.body instanceof FormData;

    if (
      rest.body &&
      !isFormData &&
      !finalHeaders["Content-Type"]
    ) {
      finalHeaders["Content-Type"] = "application/json";
    }

    const token = getToken();

    if (auth && token) {
      finalHeaders["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${path}`, {
      ...rest,
      headers: finalHeaders,
    });

    if (!res.ok) {
      let message = "Erro ao baixar arquivo.";

      try {
        const data = await res.json();
        message = data?.detail || message;
      } catch {
        // resposta não JSON
      }

      throw new ApiError(message, res.status);
    }

    return res;
  },
};

export function previewUrl(
  job_id: string,
  index: number
): string {
  return `${API_BASE}/jobs/preview/${job_id}/${index}`;
}

/**
 * Extrai o nome de arquivo sugerido
 * do header Content-Disposition.
 */
export function filenameFromResponse(
  res: Response,
  fallback: string
): string {
  const disposition =
    res.headers.get("Content-Disposition") || "";

  const match = disposition.match(
    /filename="?([^"]+)"?/
  );

  return match ? match[1] : fallback;
}

/**
 * Dispara o download de um Blob no navegador.
 */
export function downloadBlob(
  blob: Blob,
  filename: string
) {
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}