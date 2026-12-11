import type { CollectionConfig } from 'payload';
import {
  revalidateAfterChange,
  revalidateAfterDelete,
} from '@/lib/revalidate-cms';

export const Projects: CollectionConfig = {
  slug: 'projects',
  orderable: true,
  defaultSort: '_order',
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'projectKind', 'year', 'published'],
    components: {
      beforeListTable: [
        '@/components/admin/orderable-list-guard#OrderableListGuard',
        '@/components/admin/projects-bulk-actions#ProjectsBulkActions',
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'projectKind',
      type: 'select',
      required: true,
      defaultValue: 'main',
      options: [
        { label: 'Featured Project', value: 'main' },
        { label: 'Mini / Side Project', value: 'mini' },
      ],
    },
    {
      name: 'year',
      type: 'text',
      required: true,
      defaultValue: '2026',
    },
    {
      name: 'category',
      type: 'text',
      defaultValue: 'Systems & Software',
    },
    {
      name: 'role',
      type: 'text',
      defaultValue: 'Creator',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'thumbnailUrl',
      type: 'text',
      admin: {
        description:
          'Cover image URL for Featured Projects (optional for Mini / Side projects).',
      },
    },
    {
      name: 'liveUrl',
      type: 'text',
      admin: {
        description:
          'Live deployment URL (optional — especially for Mini / Side projects).',
      },
    },
    {
      name: 'repoUrl',
      type: 'text',
    },
    {
      name: 'languages',
      type: 'relationship',
      relationTo: 'languages',
      hasMany: true,
      admin: {
        description:
          'Colored language & framework icons shown on the project card (manage icons in Languages).',
      },
    },
    {
      name: 'stack',
      type: 'array',
      admin: {
        description:
          'Optional stack labels / fallback names when no Language relationship is linked.',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
};
