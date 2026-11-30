# Portfolio Navigation and Video Galleries

## Goal
Add the requested portfolio journey while preserving the existing visual style and all homepage content except the 9-video “Reels That Hit” section.

## Scope
- Change the homepage “See Our Work” link to `/our-work` and remove only its existing 9-video work section.
- Add an Our Work page linking to Short Form and Long Form galleries.
- Add a Short Form gallery with 8 9:16 samples and a Long Form gallery with 12 16:9 samples across Faceless, Podcast, Talking Head, and Vlog.
- Keep video IDs as clearly visible empty placeholders; render a useful placeholder state instead of a broken embed until IDs are supplied.
- Continue using Google Drive preview iframes, with lazy loading, fullscreen support, and no autoplay. Leave the existing Cloudinary testimonial videos unchanged.
- Preserve the dark/green palette, Anton and Inter typography, and existing homepage sections other than the specified work grid.
- Add return-home navigation, breadcrumbs, route-specific metadata, and direct-refresh support. Do not add a backend or dependencies.

## Technical details
- Use TanStack file-based routes for `/our-work`, `/our-work/short-form`, and `/our-work/long-form`.
- Keep all sample titles, categories, and nullable Drive IDs in one portfolio data module; share a responsive video-card/gallery component.
- Reuse existing semantic color and spacing classes. Do not modify the testimonial section or its Cloudinary URLs.

## Validation
- Confirm the home CTA reaches the new overview and the removed work grid is absent.
- Open all three portfolio URLs directly and verify the breadcrumbs, category sections, responsive ratios, and visible missing-ID placeholders.
- Confirm the route metadata and run the project's build check.