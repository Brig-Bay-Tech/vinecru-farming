export const SITE_URL = 'https://vinecrufarming.com';
export const BUSINESS_NAME = 'VineCru Farming Company';
export const BUSINESS_PHONE_DISPLAY = '(707) 694-6920';
export const BUSINESS_PHONE_TEL = '+17076946920';
export const BUSINESS_EMAIL = 'tatum@vinecrufarming.com';

export function formatBlogDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function postPath(id: string): string {
  return `/blog/${id}/`;
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(path, site ?? SITE_URL).href;
}
