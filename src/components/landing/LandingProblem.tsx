import React from 'react'
import Link from 'next/link'

export function LandingProblem() {
  return (
    <section className="tv-section tv-section-subtle" aria-labelledby="problem-heading">
      <div className="tv-container tv-problem-grid">
        <div>
          <h2 id="problem-heading" className="tv-h2">
            Most of your users only download files. Why buy each one a license?
          </h2>
          <p className="tv-lead">
            Per-user pricing suits teams who edit together all day. It works poorly when five people publish documents
            and two hundred people read them.
          </p>
          <p className="tv-body tv-gap-top">
            So companies ration accounts. Contractors share a login, price lists go out as email attachments, and nobody
            can say who has the current version. TeamVault charges for storage, so everyone can have their own account
            and every download has a name on it.
          </p>
        </div>

        <div className="tv-table-wrap" role="region" aria-label="Pricing example" tabIndex={0}>
          <table className="tv-table">
            <caption>Example: 60 people sharing up to 1 TB</caption>
            <thead>
              <tr>
                <th scope="col">Pricing model</th>
                <th scope="col">Calculation</th>
                <th scope="col">Monthly</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Per user</th>
                <td>60 &times; $15</td>
                <td>$900</td>
              </tr>
              <tr>
                <th scope="row">TeamVault Team</th>
                <td>1 TB, unlimited users</td>
                <td>
                  <strong>$25</strong>
                </td>
              </tr>
            </tbody>
          </table>
          <p className="tv-table-note">
            $15 is an assumed rate, not a quote from any vendor.{' '}
            <Link href="/pricing#calculator">Try your own numbers</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
