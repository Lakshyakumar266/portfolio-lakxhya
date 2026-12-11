import type { GlobalConfig } from 'payload';
import { revalidateGlobalAfterChange } from '@/lib/revalidate-cms';

export const SiteProfile: GlobalConfig = {
  slug: 'site-profile',
  hooks: {
    afterChange: [revalidateGlobalAfterChange],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      defaultValue: 'Lakshya Kumar',
    },
    {
      name: 'handle',
      type: 'text',
      required: true,
      defaultValue: 'Lakxhya',
    },
    {
      name: 'jobTitle',
      type: 'text',
      required: true,
      defaultValue: 'System Architect, Full-Stack Developer & Co-Founder / CTO',
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
      defaultValue:
        'System Architect, Full-Stack Developer & Real-Time AI Infrastructure Engineer',
    },
    {
      name: 'aboutSubtitle',
      type: 'text',
      defaultValue:
        'The path from tinkering to owning production systems end to end.',
    },
    {
      name: 'shortBio',
      type: 'textarea',
      required: true,
      admin: {
        description:
          'Concise summary used for SEO meta descriptions and the short bio overview.',
      },
    },
    {
      name: 'shortBioPoints',
      type: 'array',
      admin: {
        description:
          'Bullet points shown in the Default (short) About mode on the landing page.',
      },
      fields: [
        {
          name: 'text',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'longBio',
      type: 'array',
      admin: {
        description:
          'Paragraphs displayed when visitors switch About to the Long bio tab.',
      },
      fields: [
        {
          name: 'paragraph',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'quoteText',
      type: 'text',
      defaultValue:
        'The impediment to action advances action. What stands in the way becomes the way.',
    },
    {
      name: 'quoteAuthor',
      type: 'text',
      defaultValue: 'Marcus Aurelius',
    },
    {
      name: 'resumePdfUrl',
      type: 'text',
      required: true,
    },
  ],
};
