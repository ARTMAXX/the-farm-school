// The Farm School — admissions / visit enquiry form.
// Client-side validation, then hands the message to WhatsApp (where the team
// replies) or email. Nothing is stored on the site.
'use client';

import { useId, useState } from 'react';
import { AGE_GROUPS, CONTACT_FORM_FIELDS, SITE, wa } from '@/lib/content';

interface Values {
  name: string;
  ageGroup: string;
  date: string;
  phone: string;
  email: string;
  message: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: '', ageGroup: '', date: '', phone: '', email: '', message: '' };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  if (!values.ageGroup) errors.ageGroup = 'Please choose an age group.';
  const digits = values.phone.replace(/\D/g, '');
  if (!digits) errors.phone = 'We need a number to confirm your visit.';
  else if (digits.length < 10) errors.phone = 'That number looks too short. Please check it.';
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'That email address does not look right.';
  }
  return errors;
}

export function InquiryForm() {
  const id = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [waLink, setWaLink] = useState('');
  const [sent, setSent] = useState(false);

  const set =
    (key: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues(prev => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
    };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstKey = Object.keys(found)[0] as keyof Values | undefined;
    if (firstKey) {
      document.getElementById(`${id}-${firstKey}`)?.focus();
      return;
    }
    const lines = [
      'Hello The Farm School! I would like to enquire about admissions.',
      `Name: ${values.name}`,
      `Child's age group: ${values.ageGroup}`,
      values.date ? `Preferred visit date: ${values.date}` : '',
      `Phone / WhatsApp: ${values.phone}`,
      values.email ? `Email: ${values.email}` : '',
      values.message ? `Note: ${values.message}` : '',
    ].filter(Boolean);
    setWaLink(wa(lines.join('\n')));
    setSent(true);
  };

  if (sent) {
    return (
      <div className="card p-7" aria-live="polite">
        <h3 className="title-sm">Thank you, {values.name.split(' ')[0]}</h3>
        <p className="text-sm text-ink-2 mt-3 leading-relaxed max-w-[52ch]">
          Your enquiry is ready. Open it in WhatsApp and our team will reply with available visit
          slots, directions and anything else you need.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Send on WhatsApp
          </a>
          <button type="button" className="btn btn-secondary" onClick={() => { setValues(EMPTY); setSent(false); }}>
            Start over
          </button>
        </div>
        <p className="field-hint mt-4">
          Or email {SITE.email} / call {SITE.phoneDisplayAlt}.
        </p>
      </div>
    );
  }

  const field = (key: keyof Values, label: string, control: React.ReactNode) => (
    <div className="field">
      <label className="field-label" htmlFor={`${id}-${key}`}>
        {label}
      </label>
      {control}
      {errors[key] && (
        <p className="field-error" id={`${id}-${key}-error`}>
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {field(
        'name',
        CONTACT_FORM_FIELDS.parentName,
        <input
          id={`${id}-name`}
          name="name"
          className="input"
          value={values.name}
          onChange={set('name')}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
        />
      )}

      {field(
        'ageGroup',
        CONTACT_FORM_FIELDS.ageGroup,
        <select
          id={`${id}-ageGroup`}
          name="ageGroup"
          className="select"
          value={values.ageGroup}
          onChange={set('ageGroup')}
          aria-invalid={Boolean(errors.ageGroup)}
          aria-describedby={errors.ageGroup ? `${id}-ageGroup-error` : undefined}
        >
          <option value="">Choose one</option>
          {AGE_GROUPS.map(group => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {field(
          'date',
          CONTACT_FORM_FIELDS.date,
          <input
            id={`${id}-date`}
            name="date"
            type="date"
            className="input"
            value={values.date}
            onChange={set('date')}
          />
        )}
        {field(
          'phone',
          CONTACT_FORM_FIELDS.phone,
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            className="input"
            placeholder="+91 "
            value={values.phone}
            onChange={set('phone')}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
          />
        )}
      </div>

      {field(
        'email',
        'Email (optional)',
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          className="input"
          value={values.email}
          onChange={set('email')}
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
        />
      )}

      {field(
        'message',
        CONTACT_FORM_FIELDS.message,
        <textarea
          id={`${id}-message`}
          name="message"
          className="textarea"
          rows={4}
          value={values.message}
          onChange={set('message')}
          placeholder="Your child's age, what they love, questions about the day: anything that helps us prepare."
        />
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary btn-lg">
          Send enquiry
        </button>
        <a href={`tel:${SITE.phoneTel}`} className="btn btn-secondary btn-lg">
          Call instead
        </a>
      </div>
      <p className="field-hint">
        Nothing is stored on this site: your details open in WhatsApp so our team can reply.
      </p>
    </form>
  );
}
