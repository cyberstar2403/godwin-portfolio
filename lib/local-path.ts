export function localPath(path: string) {
  return `${process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH ?? ""}${path}`;
}
