import axios from "axios";

const TOKEN_KEY = "ecowise_token";

// "Remember me" keeps the token in localStorage; otherwise it lasts for the browser session
export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
}

export function saveToken(token, remember) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((request) => {
  const token = getToken();
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }
  return request;
});

export function getErrorMessage(error) {
  if (error.response?.data?.error) return error.response.data.error;
  if (error.request) return "Cannot reach the server. Is the backend running?";
  return "Something went wrong, please try again.";
}

// Downloads a file from a protected endpoint (a plain <a href> can't send the token)
export async function downloadFile(path, filename) {
  try {
    const { data } = await api.get(path, { responseType: "blob" });
    const url = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    // With responseType "blob", JSON error bodies arrive as a Blob too
    let serverMessage = null;
    if (error.response?.data instanceof Blob) {
      try {
        serverMessage = JSON.parse(await error.response.data.text()).error;
      } catch {
        // Not JSON; fall back to the generic message below
      }
    }
    throw new Error(serverMessage || getErrorMessage(error), { cause: error });
  }
}

export default api;
