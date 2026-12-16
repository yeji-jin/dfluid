import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import type { EmailStatus } from '@/src/sections/Newsletter/type'
import send from '@/assets/icon-send.png'
import { hasDomainDot } from '@/src/utils/validateEmail'
import styles from '@/src/sections/Newsletter/Newsletter.module.scss'

export default function NewsletterForm() {
  const [status, setStatus] = useState<EmailStatus>('default')
  const invalid = status === 'invalid'
  const submitted = status === 'submitted'

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { value, validity } = event.currentTarget
    setStatus(validity.valid && hasDomainDot(value) ? 'valid' : 'invalid')
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitted) return
    setStatus(status === 'valid' ? 'submitted' : 'invalid')
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <label htmlFor="email">Subscribe to our newsletter</label>
      <div className={styles.field} data-state={status}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Enter your email"
          aria-invalid={invalid}
          aria-describedby="feedback"
          onChange={handleChange}
        />
        <button aria-label="Subscribe" disabled={invalid || submitted}>
          <img src={send} alt="" width="32" height="32" />
        </button>
      </div>
      <div id="feedback" role="status" className={styles.feedback}>
        {invalid && <span>Please enter a valid email!</span>}
        {submitted && 'Email verified locally. Demo only, no subscription sent.'}
      </div>
    </form>
  )
}
