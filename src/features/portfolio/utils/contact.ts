export function buildEmailAddress(user: string, domain: string): string {
  return `${user}@${domain}`;
}

export function buildMailtoHref(user: string, domain: string): string {
  return `mailto:${buildEmailAddress(user, domain)}`;
}
