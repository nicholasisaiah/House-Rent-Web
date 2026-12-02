export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8001"
).replace(/\/+$/, "");

export const getImageUrl = (path) => {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:")
  ) {
    return path;
  }
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};
