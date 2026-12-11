import type { CollectionConfig } from 'payload';
import {
  revalidateAfterChange,
  revalidateAfterDelete,
} from '@/lib/revalidate-cms';

export const Languages: CollectionConfig = {
  slug: 'languages',
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  labels: {
    singular: 'Language',
    plural: 'Languages',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'iconKey', 'color'],
    description:
      'Add languages, frameworks, and tools with custom brand colors or SVG/Image icons for project cards.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'color',
      type: 'text',
      defaultValue: '#ffffff',
      admin: {
        description: 'Hex brand accent color (e.g. #3178C6)',
      },
    },
    {
      name: 'iconKey',
      type: 'select',
      defaultValue: 'custom',
      options: [
        { label: 'TypeScript', value: 'typescript' },
        { label: 'JavaScript', value: 'javascript' },
        { label: 'Python', value: 'python' },
        { label: 'Next.js', value: 'nextjs' },
        { label: 'React', value: 'react' },
        { label: 'Bun', value: 'bun' },
        { label: 'Node.js', value: 'nodejs' },
        { label: 'Fastify', value: 'fastify' },
        { label: 'Express', value: 'express' },
        { label: 'PostgreSQL', value: 'postgres' },
        { label: 'Redis', value: 'redis' },
        { label: 'Prisma', value: 'prisma' },
        { label: 'Docker', value: 'docker' },
        { label: 'WebRTC', value: 'webrtc' },
        { label: 'Three.js', value: 'threejs' },
        { label: 'Tailwind CSS', value: 'tailwind' },
        { label: 'Vite', value: 'vite' },
        { label: 'WebSockets', value: 'websockets' },
        { label: 'MQTT', value: 'mqtt' },
        { label: 'Clerk', value: 'clerk' },
        { label: 'Razorpay', value: 'razorpay' },
        { label: 'n8n', value: 'n8n' },
        { label: 'Custom SVG / URL', value: 'custom' },
      ],
    },
    {
      name: 'customSvg',
      type: 'textarea',
      admin: {
        description:
          'Optional raw <svg viewBox="...">...</svg> markup rendered cleanly at 16x16 on project cards.',
      },
    },
    {
      name: 'iconUrl',
      type: 'text',
      admin: {
        description:
          'Optional external or CDN icon URL (.svg or .png) if not using a built-in iconKey or customSvg.',
      },
    },
  ],
};
