import { createFileRoute } from '@tanstack/react-router'

// Every deep link (/projects/slug, /case-studies/slug, /resume ...) renders the same desktop;
// the XP shell opens the matching window from the URL.
export const Route = createFileRoute('/$')({ component: () => null })
