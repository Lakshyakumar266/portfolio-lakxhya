import type { CollectionConfig } from 'payload';
import {
  revalidateAfterChange,
  revalidateAfterDelete,
} from '@/lib/revalidate-cms';

export const WorkExperiences: CollectionConfig = {
  slug: 'work-experiences',
  orderable: true,
  defaultSort: '_order',
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['company', 'location', 'isCurrent', 'published'],
    components: {
      beforeListTable: [
        '@/components/admin/orderable-list-guard#OrderableListGuard',
      ],
    },
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'company',
      type: 'text',
      required: true,
    },
    {
      name: 'companyUrl',
      type: 'text',
    },
    {
      name: 'location',
      type: 'text',
      required: true,
    },
    {
      name: 'workMode',
      type: 'text',
      defaultValue: 'Remote',
    },
    {
      name: 'isCurrent',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'positions',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'employmentType',
          type: 'text',
          required: true,
          defaultValue: 'Full-time',
        },
        {
          name: 'period',
          type: 'text',
          required: true,
        },
        {
          name: 'duration',
          type: 'text',
        },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'code',
          options: [
            { label: 'Code', value: 'code' },
            { label: 'Layers / Architecture', value: 'layers' },
            { label: 'Briefcase / Founder', value: 'briefcase' },
            { label: 'Terminal / Systems', value: 'terminal' },
          ],
        },
        {
          name: 'bullets',
          type: 'array',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'skills',
          type: 'array',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
};
