import React from 'react'
import Link from 'next/link'

const SOLUTIONS = [
  {
    title: 'Engineering and manufacturing',
    body: 'Issue drawings and specifications to suppliers and machine shops, and know which revision each one took.',
    href: '/solutions/engineering',
    linkLabel: 'TeamVault for engineering',
  },
  {
    title: 'Managed service providers',
    body: 'Give client contacts their own access to network documentation, onboarding packs and reports.',
    href: '/solutions/msp',
    linkLabel: 'TeamVault for MSPs',
  },
  {
    title: 'Digital agencies',
    body: 'Hand over final assets in a folder per client. Reviewers on the client side do not add to your bill.',
  },
  {
    title: 'IT teams',
    body: 'Replace shared logins and public links with named accounts, folder permissions and one audit log.',
  },
  {
    title: 'Small and mid-sized businesses',
    body: 'Publish policies, forms and price lists to every employee and customer at a cost that stays the same as you hire.',
  },
]

export function LandingSolutions() {
  return (
    <section id="solutions" className="tv-section tv-section-subtle" aria-labelledby="solutions-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <h2 id="solutions-heading" className="tv-h2">
            For organizations with more readers than editors
          </h2>
        </div>
        <dl className="tv-def-list">
          {SOLUTIONS.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>
                {item.body}
                {item.href && (
                  <>
                    {' '}
                    <Link href={item.href}>{item.linkLabel}</Link>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
