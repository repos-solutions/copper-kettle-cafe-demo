/**
 * Which service receives form submissions, chosen at build time by the
 * PUBLIC_FORMS_PROVIDER environment variable (see astro.config.mjs and
 * docs/hosting.md). Switching providers is a hosting-dashboard setting, not a
 * code change:
 * - "netlify" (default): Netlify Forms. Only works when hosted on Netlify.
 * - "web3forms": Web3Forms (https://web3forms.com). Works on any host, e.g.
 *   Cloudflare Pages. Needs PUBLIC_WEB3FORMS_ACCESS_KEY.
 */
import { PUBLIC_FORMS_PROVIDER, PUBLIC_WEB3FORMS_ACCESS_KEY } from 'astro:env/server';

export type FormsProvider = 'netlify' | 'web3forms';

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export type FormsConfig =
  { provider: 'netlify' } | { provider: 'web3forms'; accessKey: string; endpoint: string };

export function getFormsConfig(): FormsConfig {
  if (PUBLIC_FORMS_PROVIDER === 'web3forms') {
    if (!PUBLIC_WEB3FORMS_ACCESS_KEY) {
      throw new Error(
        'PUBLIC_FORMS_PROVIDER is "web3forms" but PUBLIC_WEB3FORMS_ACCESS_KEY is not set. ' +
          'Create an access key at https://web3forms.com and add it as an environment variable.',
      );
    }
    return {
      provider: 'web3forms',
      accessKey: PUBLIC_WEB3FORMS_ACCESS_KEY,
      endpoint: WEB3FORMS_ENDPOINT,
    };
  }
  return { provider: 'netlify' };
}
