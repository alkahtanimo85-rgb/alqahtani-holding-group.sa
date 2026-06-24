# Project Architecture

This is a TanStack Start marketing site for ALQAHTANI HOLDING GROUP. The primary experience is a single bilingual Arabic/English landing page for construction material supply in Dammam.

## Key Directories

- `src/routes/__root.tsx` defines the root HTML shell, metadata, and global stylesheet import.
- `src/routes/index.tsx` contains the complete landing page UI, bilingual copy, language state, mobile navigation, product cards, contact form interaction, and WhatsApp link.
- `src/styles.css` contains the full visual system: fonts, color tokens, responsive layout, RTL/LTR behavior, and component styling.
- `public/` stores static public assets from the starter.

## Coding Conventions

- Keep user-facing Arabic and English copy together in the `copy` object in `src/routes/index.tsx`.
- Preserve the Arabic-first default: root HTML starts with `lang="ar"` and `dir="rtl"`.
- Use logical CSS properties where direction matters, such as `inset-inline-start`, so RTL and LTR layouts both work.
- Use lucide-react icons for interface symbols.
- Keep page sections on the home route unless a real content split is requested.

## Non-Obvious Decisions

- The contact form is intentionally client-side only and shows an inline success message. It does not persist submissions or send email.
- The supplied phone and WhatsApp values remain placeholders because no real number was provided.
- External Unsplash images are used to match the original request and provide real construction imagery without adding local assets.
- Product detail routes from the starter still exist, but the public navigation centers the single-page landing experience.
