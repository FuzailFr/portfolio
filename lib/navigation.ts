export const ROUTE_ORDER = ["/", "/projects", "/about", "/contact"] as const;

export type DirectionTransitionType = "nav-forward" | "nav-back";

function getRouteIndex(path: string): number {
  const clean = path.split("?")[0].split("#")[0] || "/";
  if (clean === "/") return 0;
  return ROUTE_ORDER.findIndex(
    (route) => route !== "/" && (clean === route || clean.startsWith(`${route}/`))
  );
}

export function getDirectionTransitionTypes(
  fromPath: string,
  toHref: string
): DirectionTransitionType[] | undefined {
  const fromIdx = getRouteIndex(fromPath);
  const toIdx = getRouteIndex(toHref);
  if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return undefined;
  return toIdx > fromIdx ? ["nav-forward"] : ["nav-back"];
}
