export function appendSessionUtm(destination: string, utm: Record<string, string>) {
  if (!destination) {
    return "";
  }

  const url = new URL(destination);
  Object.entries(utm).forEach(([key, value]) => {
    if (key.startsWith("utm_") && value && !url.searchParams.has(key)) {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}
