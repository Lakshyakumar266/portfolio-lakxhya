import type { CollectionConfig } from 'payload';
import {
  revalidateAfterChange,
  revalidateAfterDelete,
} from '@/lib/revalidate-cms';

export const Music: CollectionConfig = {
  slug: 'music',
  labels: {
    singular: 'Song',
    plural: 'Music',
  },
  orderable: true,
  defaultSort: '_order',
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  admin: {
    group: 'Globals',
    useAsTitle: 'title',
    defaultColumns: ['title', 'artist', 'published'],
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
      name: 'artist',
      type: 'text',
      required: true,
    },
    {
      name: 'audioUrl',
      type: 'text',
      label: 'Audio File',
      required: true,
      admin: {
        description:
          'Upload an audio file (.mp3, .wav, .ogg, .m4a) to ImageKit.',
        components: {
          Field:
            '@/components/admin/imagekit-upload-field#ImageKitAudioUploadField',
        },
      },
    },
    {
      name: 'artworkUrl',
      type: 'text',
      label: 'Cover Artwork',
      required: true,
      admin: {
        description:
          'Upload a cover artwork image (.png, .jpg, .webp) to ImageKit.',
        components: {
          Field:
            '@/components/admin/imagekit-upload-field#ImageKitArtworkUploadField',
        },
      },
    },
    {
      name: 'originalUrl',
      type: 'text',
      admin: {
        description: 'Optional Spotify or source track URL.',
      },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
};
