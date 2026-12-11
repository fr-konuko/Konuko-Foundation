'use client'

import { useState } from 'react'
import Link from 'next/link'

const amounts = [500, 1000, 2500, 5000, 10000]

export function DonationForm({ donationNote }: { donationNote?: string }) {
  const [amount, setAmount] = useState(1000)

  return (
    <div className="donation-box">
      <span className="eyebrow">A little goes a long way</span>
      <h2>Choose your contribution.</h2>
      <p>Explore a suggested amount, then contact our team to arrange your support.</p>
      <div className="amounts">
        {amounts.map((option) => (
          <button
            key={option}
            type="button"
            className={amount === option ? 'active' : ''}
            aria-pressed={amount === option}
            onClick={() => setAmount(option)}
          >
            KSh {option.toLocaleString()}
          </button>
        ))}
      </div>
      <div className="impact-note">
        KSh {amount.toLocaleString()} can support learning materials, training or program activities.
      </div>
      {donationNote && <p>{donationNote}</p>}
      <Link className="btn btn-primary full" href="/contact">Arrange your donation <span aria-hidden="true">↗</span></Link>
      <p className="small">Online payments are not available yet. Our team can help with the next steps.</p>
    </div>
  )
}
