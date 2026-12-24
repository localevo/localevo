// Service illustrations also appear at a larger size on the homepage.
export function iconSources(name: string) {
  const path = `/assets/images/${name}`;
  return name.startsWith('service-')
    ? `${path}-128.webp 128w, ${path}.webp 256w`
    : `${path}-80.webp 80w, ${path}.webp 204w`;
}
