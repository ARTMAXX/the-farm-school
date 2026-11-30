// The Farm School - Utility Functions

import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getWhatsAppUrl(message: string, phone: string = '918979349520'): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppUrlForEvent(eventTitle: string): string {
  const message = `Hi The Farm School! I'd like to register for "${eventTitle}".`;
  return getWhatsAppUrl(message);
}

export function getWhatsAppUrlForEnquiry(category: string, details?: string): string {
  let message = `Hi The Farm School! I'm interested in ${category}.`;
  if (details) message += ` Details: ${details}`;
  return getWhatsAppUrl(message);
}

export function getMapsUrl(query: string = 'Banjarewala Grunt near Biharigarh Uttarakhand'): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '…';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function isInViewport(element: Element): boolean {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

export function observeIntersection(
  element: Element,
  callback: (entry: IntersectionObserverEntry) => void,
  options: IntersectionObserverInit = {}
): IntersectionObserver {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(callback);
  }, {
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1,
    ...options,
  });
  observer.observe(element);
  return observer;
}

export function getReadingTime(text: string, wordsPerMinute = 200): number {
  const words = text.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export function generateSchemaOrg(type: 'WebSite' | 'EducationalOrganization' | 'Event' | 'Article', data: Record<string, unknown>): object {
  const base = {
    '@context': 'https://schema.org',
    '@type': type,
  };
  return { ...base, ...data };
}