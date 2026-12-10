'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { wa } from '@/lib/content';

const INTERESTS = [
  'Farm Visit',
  'Farm Club / Sunday School',
  'School Collaboration',
  'Corporate / Organisation',
  'Other',
];

export function ContactEnquiryForm() {
  const [sendLink, setSendLink] = useState('');
  const [interest, setInterest] = useState('');
  const [topic, setTopic] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('interest');
    const requestedTopic = params.get('topic');
    if (requested) {
      const normalized = requested === 'Farm Club' ? 'Farm Club / Sunday School' : requested;
      if (INTERESTS.includes(normalized)) setInterest(normalized);
    }
    if (requestedTopic) setTopic(requestedTopic);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields: [string, string][] = [
      ['Name', 'name'],
      ['Phone / WhatsApp', 'phone'],
      ['Email', 'email'],
      ['Interested in', 'interest'],
      ['Experience', 'topic'],
      ['Participant age group', 'ageGroup'],
      ['Number of participants', 'participants'],
      ['Preferred date', 'date'],
      ['City / institution', 'location'],
      ['Message', 'message'],
    ];
    const lines = [
      'Hello The Farm School! I would like to make an enquiry.',
      ...fields
        .map(([label, key]) => {
          const value = String(data.get(key) ?? '').trim();
          return value ? `${label}: ${value}` : '';
        })
        .filter(Boolean),
    ];
    setSendLink(wa(lines.join('\n')));
  }

  return (
    <div>
      {sendLink ? (
        <div className="card p-6 sm:p-8">
          <h2 className="title-sm">Your enquiry is ready</h2>
          <p className="text-sm text-ink-2 mt-3">
            Send the details to The Farm School on WhatsApp. The team can follow up about
            availability, arrangements and any details that still need confirmation.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={sendLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Continue to WhatsApp
            </a>
            <button type="button" className="btn btn-secondary" onClick={() => setSendLink('')}>
              Edit details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-4">
          <div className="field">
            <label className="field-label" htmlFor="contact-name">Name</label>
            <input className="input" id="contact-name" name="name" autoComplete="name" required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="field">
              <label className="field-label" htmlFor="contact-phone">Phone / WhatsApp</label>
              <input className="input" id="contact-phone" name="phone" type="tel" autoComplete="tel" required />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="contact-email">Email</label>
              <input className="input" id="contact-email" name="email" type="email" autoComplete="email" />
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="contact-interest">Interested in</label>
            <select
              className="select"
              id="contact-interest"
              name="interest"
              required
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
            >
              <option value="" disabled>Select an enquiry type</option>
              {INTERESTS.map((interest) => <option key={interest}>{interest}</option>)}
            </select>
            {topic && (
              <>
                <input type="hidden" name="topic" value={topic} />
                <p className="field-hint">Experience: {topic}</p>
              </>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="field">
              <label className="field-label" htmlFor="contact-age">Participant age group</label>
              <input className="input" id="contact-age" name="ageGroup" placeholder="Optional" />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="contact-count">Number of participants</label>
              <input className="input" id="contact-count" name="participants" type="number" min="1" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="field">
              <label className="field-label" htmlFor="contact-date">Preferred date</label>
              <input className="input" id="contact-date" name="date" type="date" />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="contact-location">City / institution</label>
              <input className="input" id="contact-location" name="location" autoComplete="organization" />
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="contact-message">Message</label>
            <textarea className="textarea" id="contact-message" name="message" rows={4} />
          </div>
          <button type="submit" className="btn btn-primary">Prepare WhatsApp enquiry</button>
          <p className="field-hint">
            Submitting prepares a WhatsApp message; it is only sent after you confirm in WhatsApp.
          </p>
        </form>
      )}
    </div>
  );
}
