import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Posts } from './collections/Posts'
import { Vacancies } from './collections/Vacancies'
import { Locations } from './collections/Locations'
import { TalentRequests } from './collections/TalentRequests'
import { ContactSubmissions } from './collections/ContactSubmissions'

import { SiteSettings } from './globals/SiteSettings'
import { Stats } from './globals/Stats'
import { About } from './globals/About'
import { PrivacyPolicy } from './globals/LegalPrivacy'
import { TermsOfService } from './globals/LegalTerms'
import { CookiePolicy } from './globals/LegalCookies'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Services,
    Posts,
    Vacancies,
    Locations,
    TalentRequests,
    ContactSubmissions,
  ],

  globals: [SiteSettings, Stats, About, PrivacyPolicy, TermsOfService, CookiePolicy],

  localization: {
    locales: [
      { code: 'es', label: 'Español' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'es',
    fallback: true,
  },

  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
