# GitHub Copilot certification – integration

The supplied ZIP contains the portfolio configuration and public media, but its `src/` directory has no application source files. To avoid overwriting or guessing at the existing Certificates section, this update is provided as a ready-to-drop-in component.

## Files added
- `src/components/Certificates/GitHubCopilotCertification.tsx`
- `src/components/Certificates/GitHubCopilotCertification.css`
- `public/images/github-copilot-certification.webp`
- `public/images/github-copilot-certification.pdf`

## Add it to the existing Certificates section

Import the component in the page/component that currently renders the certificate cards:

```tsx
import GitHubCopilotCertification from './components/Certificates/GitHubCopilotCertification';
```

Then render it alongside the existing certificate cards (adjust the relative import path if needed):

```tsx
<GitHubCopilotCertification />
```

The component uses the project's existing `framer-motion` and `lucide-react` dependencies. It keeps the portfolio's charcoal/ivory/yellow visual direction, adds subtle scroll/hover motion, and links both the CTA and certificate preview to the Microsoft Learn verification URL.

## Credential details used
- Certification: GitHub Copilot
- Issuer: Microsoft
- Credential ID: F5BF18518083CAA
- Certification number: 50B3E4-53F8C7
- Earned: December 13, 2026
- Expires: December 14, 2027
- Verification: https://learn.microsoft.com/api/credentials/share/en-us/YogendharBolisetti-7164/F5BF18518083CAA?sharingId=20E0F9020461AC31
