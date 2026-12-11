import type { CollectionConfig } from 'payload';
import {
  revalidateAfterChange,
  revalidateAfterDelete,
} from '@/lib/revalidate-cms';

export const Posts: CollectionConfig = {
  slug: 'posts',
  orderable: true,
  defaultSort: '_order',
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'publishedAt'],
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'markdownBody',
      type: 'textarea',
      admin: {
        description:
          'Plain text / Markdown fallback body if richText editor is empty.',
      },
    },
    {
      name: 'thumbnailUrl',
      type: 'text',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'readTime',
      type: 'text',
      defaultValue: '4 min read',
    },
    {
      name: 'isDummy',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'published',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
    },
  ],
};
