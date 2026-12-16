import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';

import { Users } from './collections/Users';
import { Media } from './collections/Media';
import { Languages } from './collections/Languages';
import { WorkExperiences } from './collections/WorkExperiences';
import { Projects } from './collections/Projects';
import { Posts } from './collections/Posts';
import { Experiments } from './collections/Experiments';
import { Music } from './collections/Music';
import { SiteProfile } from './globals/SiteProfile';
import { seedPayloadCollections } from './lib/seed-payload';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const srcDir =
  path.basename(dirname) === 'src'
    ? path.resolve(dirname)
    : path.resolve(dirname, 'src');

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: srcDir,
    },
  },
  collections: [
    Users,
    Media,
    Languages,
    WorkExperiences,
    Projects,
    Posts,
    Experiments,
    Music,
  ],
  globals: [SiteProfile],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'fallback-dev-secret-change-in-env',
  typescript: {
    outputFile: path.resolve(srcDir, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DIRECT_URL || process.env.DATABASE_URL || '',
    },
    push: true,
  }),
  sharp,
  onInit: async (payload) => {
    await seedPayloadCollections(payload);
  },
});
