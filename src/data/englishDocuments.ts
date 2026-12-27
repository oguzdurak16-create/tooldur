/** Türkçe gizlilik, çerez, kullanım şartları ve teknik not sayfalarının tam İngilizce karşılıkları. Türkçe sayfa değişince burası da değişmeli. */
export interface EnglishDocumentSection {
  title: string;
  text?: string[];
  list?: string[];
  /** Tablo: ilk satır başlıktır. */
  table?: string[][];
  after?: string[];
}

export interface EnglishDocument {
  updated?: string;
  turkishHref: string;
  sections: EnglishDocumentSection[];
}

export const englishDocuments: Record<'privacy' | 'terms' | 'cookies' | 'technical-call-library', EnglishDocument> = {
  privacy: {
    updated: 'April 2026',
    turkishHref: '/gizlilik',
    sections: [
      { title: 'Data controller', text: ['Under Turkish Personal Data Protection Law No. 6698 (KVKK), the controller of personal data processed through Tooldur.com is Oğuzhan Durak / Tooldur.com, Bursa, Türkiye. Contact: tooldur@gmail.com.'] },
      {
        title: 'What we process',
        list: [
          'Identity and contact: name, e-mail address and optional profile details.',
          'Account and security: user ID, session records, and your password in hashed form only.',
          'Usage: calculation history, saved results, notes, and project, task, comment and attachment records.',
          'Team invitations: e-mail addresses and membership status of people invited to a project.',
          'Technical: IP address, device and browser details, error records and security logs.',
          'Cookies: essential cookies, plus analytics and advertising cookies only if you allow them.',
        ],
        after: ['Using a calculator without an account creates no calculation record. The arithmetic runs mostly in your browser.'],
      },
      {
        title: 'Why we process it',
        list: [
          'To create accounts, sign you in and manage sessions.',
          'To provide calculation history, notes and project management.',
          'To run invitations, assignments, comments and attachments.',
          'To keep the site secure, prevent abuse, and fix errors and performance problems.',
          'To meet legal obligations.',
          'With your permission, for analytics, advertising and product updates.',
        ],
      },
      {
        title: 'Legal grounds',
        list: [
          'Contract: membership, sign-in, calculation history, notes and project management.',
          'Legitimate interest: site security, abuse prevention, error records and service quality.',
          'Legal obligation: requests from authorities and statutory retention.',
          'Explicit consent: optional analytics cookies, advertising cookies and product e-mails.',
        ],
        after: ['Reading this notice does not count as consent. Processing that needs consent is asked for separately.'],
      },
      {
        title: 'Service providers and transfers',
        text: ['Your personal data is not sold. It is shared, to a limited extent, with the providers below.'],
        list: [
          'Supabase: database, authentication and file storage.',
          'Vercel: hosting, deployment and technical logs.',
          'Resend or a similar e-mail service: sign-up, password reset and transactional messages.',
          'Google Analytics: visit statistics, only if you allow it.',
          'Google AdSense and Google Ads: ad display and measurement, only if you allow it.',
        ],
        after: ['These providers may keep servers outside Türkiye, so data can be transferred abroad. Analytics and advertising transfers depend on your cookie choice.'],
      },
      {
        title: 'How long we keep it',
        list: [
          'Account data: while the account is active. After a deletion request, erasure or anonymization starts within 30 days, except where technical or legal reasons require retention.',
          'Calculation history and notes: until you delete them or close the account.',
          'Project data: while the project or membership is active, or until an authorized user deletes it.',
          'Invitation records: for a reasonable period covering the invitation and any security or dispute follow-up.',
          'Server and security logs: normally up to 90 days.',
          'Analytics: for the period set in Google Analytics. Browser records used for Tooldur’s own daily visit count are kept for 30 days.',
        ],
      },
      { title: 'Your rights', text: ['Under Article 11 of the KVKK you may ask whether your data is processed, request information about it, learn who received it, have it corrected or erased, object, and claim compensation for damage. Write to tooldur@gmail.com. Requests are concluded within 30 days at the latest.'] },
      { title: 'Children', text: ['Tooldur is not intended for people under 18. If you believe we hold data about a minor, contact us so that we can review and delete it.'] },
      { title: 'Changes', text: ['This notice may be updated when needed. The current version is always published on this page.'] },
    ],
  },
  cookies: {
    updated: 'December 2026',
    turkishHref: '/cerez-politikasi',
    sections: [
      { title: 'What cookies do here', text: ['Cookies are small files a website stores in your browser. Tooldur uses them for sessions, security and saving your choices. With your permission they are also used for analytics and ad measurement.'] },
      {
        title: 'Consent',
        list: [
          'Essential cookies are needed for the site to work and cannot be turned off.',
          'Google Analytics does not load until you allow analytics.',
          'Google AdSense and Google Ads do not load until you allow advertising.',
          '“Accept All”, “Reject All” and “Manage Preferences” are offered side by side.',
          'Rejecting optional cookies does not limit the calculators.',
          'If you withdraw consent, Tooldur deletes the Google measurement and advertising cookies left in your browser, reloads the page and stops loading Google scripts.',
        ],
      },
      {
        title: 'Cookies in use',
        table: [
          ['Name', 'Category', 'Provider', 'Purpose', 'Duration'],
          ['tooldur_cookie_consent', 'Essential', 'Tooldur', 'Stores your cookie choice', 'Until you change it'],
          ['supabase-auth-token and session cookies', 'Essential', 'Supabase / Tooldur', 'Sign-in and security', 'Session, or while signed in'],
          ['tooldur-traffic-browser', 'Analytics', 'Tooldur', 'Counts daily browsers and sessions with a random ID in local storage', '30 days'],
          ['_ga, _ga_*', 'Analytics', 'Google Analytics', 'Visit and performance measurement', 'Set by Google, usually up to 2 years'],
          ['_gid, _gat', 'Analytics', 'Google Analytics', 'Visit statistics and rate limiting', 'Short-lived'],
          ['__gads, __gpi, IDE, DSID and similar', 'Advertising', 'Google AdSense / Google Ads', 'Ad display, measurement and personalization', 'Set by Google'],
        ],
      },
      { title: 'Changing your choice', text: ['Open the cookie settings from the footer of any page. You can also delete or block cookies in your browser settings.'] },
      { title: 'Third-party services', text: ['Google’s services are also subject to Google’s own policies: policies.google.com/privacy. Ad personalization can be managed at adssettings.google.com, and the Google Analytics opt-out add-on is at tools.google.com/dlpage/gaoptout.'] },
      { title: 'Contact', text: ['Questions about this policy: tooldur@gmail.com.'] },
    ],
  },
  terms: {
    updated: 'March 2026',
    turkishHref: '/kullanim-sartlari',
    sections: [
      { title: 'Acceptance', text: ['By using Tooldur.com you confirm that you have read, understood and accepted these terms. If you do not accept them, please do not use the site. Accepting the terms is required to create an account; the privacy notice is separate, and anything that needs consent is asked for separately.'] },
      { title: 'The service', text: ['Tooldur is a free online platform with engineering calculators, unit converters, technical drawing modules, a material library, a project board and an engineering notebook.', 'Calculators are for information and reference. For critical engineering decisions, structural design or safety-related work, an independent professional must verify the results.'] },
      {
        title: 'Accounts',
        list: [
          'An account needs a valid e-mail address and a password of at least 6 characters.',
          'You are responsible for keeping the account secure and for everything done through it.',
          'Accounts with false or misleading details, or with someone else’s details, are not allowed.',
          'Tooldur may suspend or close suspicious accounts without prior notice.',
        ],
      },
      {
        title: 'Acceptable use',
        text: ['The platform may only be used for lawful purposes. The following are prohibited:'],
        list: [
          'Damaging the platform, slowing it down or preventing it from working.',
          'Scraping, bots or unauthorized API access.',
          'Copying, compiling or reverse engineering the source code without permission.',
          'Trying to reach other users’ data.',
          'Redistributing any part of the platform commercially.',
          'Uploading or spreading malware.',
        ],
        after: ['Violations may lead to blocked access and, where necessary, legal action.'],
      },
      {
        title: 'Intellectual property',
        list: [
          'The site content, design, logo, source code, calculation formulas and algorithms belong to Tooldur.',
          'Your results and the content you create or upload, such as notes and projects, belong to you.',
          'No part of the platform may be copied, reproduced or used commercially without written permission.',
          'Third-party open-source libraries remain under their own licenses.',
        ],
      },
      {
        title: 'Disclaimer',
        text: ['Results are for reference and are provided “as is”. Tooldur is not liable for direct or indirect damage arising from calculation errors, outdated formulas or engineering decisions based on the results.'],
        list: [
          'Uninterrupted or error-free operation is not guaranteed.',
          'Access may be interrupted by maintenance, updates or technical problems.',
          'As a free service, Tooldur offers no service level agreement.',
          'Tooldur is not responsible for the content of linked third-party sites.',
        ],
      },
      {
        title: 'Project management',
        list: [
          'Projects, tasks, comments and attachments are stored on Supabase.',
          'You are responsible for the files you upload. Illegal, infringing or harmful files are prohibited.',
          'When you invite a team member, their e-mail address is stored with the project.',
          'Backups of project data are not guaranteed. Keep your own copy of important data.',
        ],
      },
      { title: 'Deleting your account', text: ['Use the delete option in your profile settings where available, or write to tooldur@gmail.com. Personal data is permanently deleted within 30 days, and calculation history and notes cannot be recovered. Some logs may be kept until their legal retention period ends.'] },
      { title: 'Changes', text: ['These terms may be updated with prior notice. Registered users are told about significant changes by e-mail. Continuing to use the platform means you accept the updated terms.'] },
      { title: 'Governing law', text: ['These terms are governed by the laws of the Republic of Türkiye, and Turkish courts and enforcement offices have jurisdiction.'] },
      { title: 'Contact', text: ['Questions and requests: tooldur@gmail.com.'] },
    ],
  },
  'technical-call-library': {
    turkishHref: '/teknik-cagri-kutuphanesi',
    sections: [
      { title: 'General tolerance', text: ['General tolerances to ISO 2768-m unless otherwise stated. Critical dimensions are toleranced individually on the drawing.'] },
      { title: 'Surface roughness', text: ['Machined surfaces Ra 3.2. Bearing and sealing surfaces Ra 1.6. No burrs or sharp corners.'] },
      { title: 'Keyway', text: ['Keyway dimensions according to shaft diameter. Keyway sides free of burrs. Check key clearance and backlash after assembly.'] },
      { title: 'Bearing seat', text: ['Inspect bearing seats for size, concentricity and surface finish together. Select the tolerance for the bearing type and load.'] },
      { title: 'Welding', text: ['Remove burrs, slag and spatter from weld areas. Check the part for distortion and dimensions after welding.'] },
      { title: 'Coating and painting', text: ['Mask the areas shown on the drawing before coating or painting. Coating thickness must not reduce assembly clearances.'] },
      { title: 'Heat treatment', text: ['After heat treatment, check hardness, cracks and dimensional change. Leave the finishing allowance given in the process plan.'] },
      { title: 'Assembly', text: ['Clean contact surfaces before assembly. Tighten fasteners to the specified torque. Moving parts must run freely.'] },
      { title: 'Threads', text: ['Tapped hole entries free of burrs. In blind holes, check effective thread length and chip clearance.'] },
      { title: 'Edges', text: ['Break sharp edges and deburr unless otherwise stated. No surface damage that prevents assembly.'] },
    ],
  },
};
