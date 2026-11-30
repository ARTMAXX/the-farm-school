// The Farm School — Campus visit / admissions enquiry modal.
// Opens from every "Book a Visit" CTA on the site. Validation is client-side;
// on submit the details are handed to WhatsApp, which is where the team replies.
'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AGE_GROUPS, CONTACT_FORM_FIELDS, SITE, wa } from '@/lib/content';

interface VisitContextValue {
  open: (topic?: string) => void;
  close: () => void;
  isOpen: boolean;
}

const VisitContext = createContext<VisitContextValue | null>(null);

export function useVisit(): VisitContextValue {
  const ctx = useContext(VisitContext);
  if (!ctx) throw new Error('useVisit must be used inside <VisitProvider>');
  return ctx;
}

export function VisitProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState<string | undefined>(undefined);

  const open = useCallback((nextTopic?: string) => {
    setTopic(nextTopic);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close, isOpen }), [open, close, isOpen]);

  return (
    <VisitContext.Provider value={value}>
      {children}
      <VisitModal open={isOpen} topic={topic} onClose={close} />
    </VisitContext.Provider>
  );
}

interface FormState {
  name: string;
  ageGroup: string;
  date: string;
  phone: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: '', ageGroup: '', date: '', phone: '', message: '' };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  if (!values.ageGroup) errors.ageGroup = 'Please choose an age group.';
  if (!values.date) errors.date = 'Please pick a date you would like to visit.';
  const digits = values.phone.replace(/\D/g, '');
  if (!digits) errors.phone = 'We need a number to confirm your visit.';
  else if (digits.length < 10) errors.phone = 'That number looks too short. Please check it.';
  return errors;
}

function VisitModal({ open, topic, onClose }: { open: boolean; topic?: string; onClose: () => void }) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [waLink, setWaLink] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 60);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.clearTimeout(timer);
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues(prev => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstKey = (Object.keys(found)[0] as keyof FormState) || null;
      if (firstKey) {
        const el = panelRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
        el?.focus();
      }
      return;
    }
    const lines = [
      'Hello The Farm School! I would like to book a campus visit.',
      topic ? `Regarding: ${topic}` : '',
      `Name: ${values.name}`,
      `Child's age group: ${values.ageGroup}`,
      `Preferred date: ${values.date}`,
      `Phone / WhatsApp: ${values.phone}`,
      values.message ? `Note: ${values.message}` : '',
    ].filter(Boolean);
    setWaLink(wa(lines.join('\n')));
    setSubmitted(true);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-modal flex items-end sm:items-center justify-center">
      <button
        type="button"
        aria-label="Close enquiry"
        onClick={onClose}
        className="absolute inset-0 bg-backdrop backdrop-blur-[6px] cursor-default"
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full sm:max-w-xl max-h-[92svh] overflow-y-auto bg-paper-3 border border-rule sm:rounded-card p-6 sm:p-9 shadow-lift animate-[fadeUp_320ms_cubic-bezier(0.22,1,0.36,1)]"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id={titleId} className="title-sm">
              {submitted ? 'Your details are ready' : 'Book a campus visit'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 w-9 h-9 grid place-items-center rounded-pill border border-rule text-ink hover:bg-paper-2 transition-colors duration-short"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="space-y-5">
            <p className="prose-measure">
              Thank you, {values.name.split(' ')[0]}. We have your request for{' '}
              <strong className="text-ink">{values.date}</strong>. Send it to us on WhatsApp and our
              team will reply with a confirmed slot and directions.
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm border-t border-rule pt-5">
              <div>
                <dt className="label">Age group</dt>
                <dd className="text-ink">{values.ageGroup}</dd>
              </div>
              <div>
                <dt className="label">Phone</dt>
                <dd className="text-ink">{values.phone}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Send on WhatsApp
              </a>
              <button type="button" className="btn btn-secondary" onClick={reset}>
                Start over
              </button>
            </div>
            <p className="field-hint">
              Prefer to talk? Call {SITE.phoneDisplayAlt} or write to {SITE.email}.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <p className="prose-measure text-sm">
              Tell us a little about your family and the morning you have in mind. Visits run by prior
              appointment so we can prepare the campus.
            </p>

            <div className="field">
              <label className="field-label" htmlFor="visit-name">
                {CONTACT_FORM_FIELDS.parentName}
              </label>
              <input
                ref={firstFieldRef}
                id="visit-name"
                name="name"
                className="input"
                value={values.name}
                onChange={set('name')}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'visit-name-error' : undefined}
              />
              {errors.name && (
                <p className="field-error" id="visit-name-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label className="field-label" htmlFor="visit-age">
                {CONTACT_FORM_FIELDS.ageGroup}
              </label>
              <select
                id="visit-age"
                name="ageGroup"
                className="select"
                value={values.ageGroup}
                onChange={set('ageGroup')}
                aria-invalid={Boolean(errors.ageGroup)}
                aria-describedby={errors.ageGroup ? 'visit-age-error' : undefined}
              >
                <option value="">Choose one</option>
                {AGE_GROUPS.map(group => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
              {errors.ageGroup && (
                <p className="field-error" id="visit-age-error">
                  {errors.ageGroup}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="field">
                <label className="field-label" htmlFor="visit-date">
                  {CONTACT_FORM_FIELDS.date}
                </label>
                <input
                  id="visit-date"
                  name="date"
                  type="date"
                  className="input"
                  value={values.date}
                  onChange={set('date')}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'visit-date-error' : undefined}
                />
                {errors.date && (
                  <p className="field-error" id="visit-date-error">
                    {errors.date}
                  </p>
                )}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="visit-phone">
                  {CONTACT_FORM_FIELDS.phone}
                </label>
                <input
                  id="visit-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  className="input"
                  placeholder="+91 "
                  value={values.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'visit-phone-error' : undefined}
                />
                {errors.phone && (
                  <p className="field-error" id="visit-phone-error">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="visit-message">
                {CONTACT_FORM_FIELDS.message}
              </label>
              <textarea
                id="visit-message"
                name="message"
                className="textarea"
                rows={3}
                value={values.message}
                onChange={set('message')}
                placeholder="Ages, group size, questions: anything that helps us prepare."
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button type="submit" className="btn btn-primary">
                Continue to WhatsApp
              </button>
              <a href={`tel:${SITE.phoneTel}`} className="btn btn-secondary">
                Call instead
              </a>
            </div>
            <p className="field-hint">
              Nothing is stored on this site: your details open in WhatsApp so our team can reply.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
