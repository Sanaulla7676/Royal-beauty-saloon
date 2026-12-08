export function assetPath(path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  const normalizedPath = path.startsWith("/") ? path : "/" + path
  return basePath + normalizedPath
}