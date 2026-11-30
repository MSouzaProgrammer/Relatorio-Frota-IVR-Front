
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");

if (!API_URL) {
  throw new Error("VITE_API_URL não foi configurada.");
}

async function api<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  // Não envia token antigo nas rotas públicas de autenticação.
  const rotaPublica =
    endpoint === "/auth/login" ||
    endpoint === "/auth/register";

  const token = sessionStorage.getItem("token");

  if (!rotaPublica && token) {
    headers.set("Authorization", `Bearer ${token}`);
  } else {
    headers.delete("Authorization");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let mensagem = `Erro HTTP: ${response.status}`;

    try {
      const erro = await response.json();

      if (erro?.message) {
        mensagem = erro.message;
      } else if (erro?.error) {
        mensagem = erro.error;
      }
    } catch {
      // A resposta não contém JSON.
    }

    throw new Error(mensagem);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const texto = await response.text();

  if (!texto) {
    return undefined as T;
  }

  return JSON.parse(texto) as T;
}

export default api;
