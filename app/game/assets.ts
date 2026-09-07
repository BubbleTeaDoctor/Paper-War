declare global {
  interface Window {
    __PAPER_WAR_ASSET_BASE__?: string;
  }
}

export function assetPath(path: string) {
  const configuredBase =
    typeof window === "undefined" ? undefined : window.__PAPER_WAR_ASSET_BASE__;
  const base = configuredBase?.replace(/\/$/, "") ?? "/assets";
  if (path.startsWith(`${base}/`)) return path;
  return `${base}/${path.replace(/^\/?assets\//, "").replace(/^\//, "")}`;
}
