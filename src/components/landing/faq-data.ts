export interface FaqItem {
  question: string
  answer: string
}

export const HOME_FAQ: FaqItem[] = [
  {
    question: 'Do external clients and contractors count as users?',
    answer:
      'They can all have accounts, and none of them changes your price. Plans differ by storage, verified download allowance and recycle bin retention.',
  },
  {
    question: 'Do recipients need an account to open a verified download?',
    answer:
      'Yes. They sign in so that the download is tied to an email address. They do not need to be a member of your workspace.',
  },
  {
    question: 'Can someone remove the PDF watermark?',
    answer:
      'The watermark is a cover page added in front of the original pages, so someone with a PDF editor could delete it. The file would then fail the checksum check, and your log still shows who downloaded it. It is there for traceability. It does not prevent copying.',
  },
  {
    question: 'Which files can be sent as verified downloads?',
    answer:
      'PDFs. Other file types can be stored, shared with workspace members and synced, up to 2 GB per file by default.',
  },
  {
    question: 'Is Community Edition open source?',
    answer:
      'It is source-available under the Business Source License 1.1. You can read, modify and run it for your own organization, but you cannot sell it or offer it as a hosted service without a commercial license. Each release converts to the Apache 2.0 license four years after it comes out.',
  },
  {
    question: 'Can we move between Cloud and Community Edition?',
    answer:
      'There is no migration tool today. Moving means downloading your files, uploading them to the other edition, and setting up users, groups and permissions again.',
  },
]

export const PRICING_FAQ: FaqItem[] = [
  {
    question: 'How does the free trial work?',
    answer:
      'Create an account, choose Team, Pro or Business, and enter a card at checkout. The first charge is made after 14 days. If you cancel before then, you are not charged.',
  },
  {
    question: 'How do I cancel or change plans?',
    answer:
      'A workspace administrator can open the billing portal from Admin, then Settings, then Manage Subscription.',
  },
  {
    question: 'What happens to our files if we cancel?',
    answer:
      'The workspace stops accepting uploads when the subscription ends. Download anything you want to keep before that date.',
  },
  {
    question: 'What is a verified download?',
    answer:
      'A PDF sent through the Verified Downloads folder, where you can set allowed recipients, expiry, a download limit and a watermark. Ordinary downloads by workspace members are not counted.',
  },
  {
    question: 'What if we need more than 8 TB?',
    answer: 'Email enterprise@teamvault.cloud with the storage you need and we will quote for it.',
  },
  {
    question: 'Is self-hosting cheaper?',
    answer:
      'It depends on what you already run. Community Edition has no license fee for internal use, but you pay for hosting, storage, a database and an identity provider, and someone has to handle updates and backups.',
  },
]

export const COMMUNITY_FAQ: FaqItem[] = [
  {
    question: 'Is anything held back from Community Edition?',
    answer:
      'The file vault is the same code that runs on TeamVault Cloud. Three things are Cloud only: Slack integration, the Agent API and Stripe billing.',
  },
  {
    question: 'Can we use it commercially?',
    answer:
      'You can use it inside your business. You need a commercial license to sell it, host it for third parties, or build it into a product. If you are unsure which side of the line you are on, email licensing@teamvault.cloud.',
  },
  {
    question: 'Can it run fully offline?',
    answer:
      'Not as shipped. Sign-in depends on Auth0, which is an external service. Files can stay on your own hardware by using MinIO or Ceph as the storage backend.',
  },
  {
    question: 'Does it work with a plain PostgreSQL server?',
    answer:
      'Not on its own. The application talks to the database through the Supabase API, so you need a Supabase project, either hosted or self-hosted.',
  },
  {
    question: 'Can we move to TeamVault Cloud later?',
    answer:
      'Yes, by hand. There is no migration tool, so you would upload your files to a Cloud workspace and set up users and permissions again.',
  },
]

export function faqSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}
