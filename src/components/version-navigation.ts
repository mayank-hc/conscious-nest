export type PrimaryPath = "/" | "/about" | "/services" | "/contact";

export function primaryF1Links(body: string) {
  return body.replace(/href="\/F1\/(about|services|contact)(?=#|")/g, 'href="/$1')
    .replace(/href="\/F1(?=")/g, 'href="/');
}

export function isolatedV2Links(body: string) {
  return body.replace(/href="\/(about|services|contact)(?=#|")/g, 'href="/v2/$1')
    .replace(/href="\/"/g, 'href="/v2"');
}

export function canonicalUrl(path: PrimaryPath) {
  return `https://consciousnest.co${path}`;
}
