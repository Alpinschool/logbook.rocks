# Contact form delivery

The Alpine unit contact form posts through **FormSubmit** (no server secrets in the static site).

- Endpoint: `https://formsubmit.co/ajax/me@kavehrs.com`
- Method: `POST` JSON via `fetch` from `src/components/ContactForm.astro`
- Fields: `name`, `email`, `message`, `_subject`
- Honeypot: hidden `_honey` field (bots that fill it are ignored client-side)
- UI: client validation, sending / success / error states, retry

## Owner activation

FormSubmit sends a one-time activation email to `me@kavehrs.com` after the first live submission. Confirm that email so later messages are delivered.

## Local / CI note

This is a public form endpoint by design; do not put API tokens in client code.
