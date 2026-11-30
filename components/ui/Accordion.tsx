// The Farm School — accessible accordion (FAQ, framework panels).
'use client';

import { useId, useState } from 'react';

export interface AccordionItem {
  q: string;
  a: string;
}

export function Accordion({ items, initialOpen = -1 }: { items: AccordionItem[]; initialOpen?: number }) {
  const baseId = useId();
  const [open, setOpen] = useState<number>(initialOpen);

  return (
    <div className="border-0">
      {items.map((item, i) => {
        const expanded = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-trigger-${i}`;
        return (
          <div className="accordion-item" key={item.q}>
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                className="accordion-trigger"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : i)}
              >
                <span>{item.q}</span>
                <svg
                  className="accordion-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.4" fill="none" />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion-panel"
              data-open={expanded}
              aria-hidden={!expanded}
              data-keep=""
            >
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
