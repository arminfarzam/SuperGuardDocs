const isProduction = process.env.NODE_ENV === "production";

export const BASE_PATH = isProduction ? "/SuperGuard" : "";

export function publicPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
