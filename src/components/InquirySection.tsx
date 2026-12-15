import { useForm, ValidationError } from '@formspree/react'
import type { Ref } from 'react'

export default function InquirySection({
  projectRef,
}: {
  projectRef?: Ref<HTMLSelectElement>
}) {
  const [state, submit] = useForm('xojbdzzd')
  return (
    <section id="inquire" className="blockArea">
      <div>
        <p className="tag">Inquiries</p>
        <h2>
          {state.succeeded ? (
            'Thank you.'
          ) : (
            <>
              Let’s <em>talk.</em>
            </>
          )}
        </h2>
        <p role="status">
          {state.succeeded
            ? 'Your inquiry is in. I’ll be in touch soon.'
            : 'Tell me what you’re planning and where. I’ll follow up with availability and next steps, usually within 24–48 hours.'}
        </p>
      </div>
      {!state.succeeded && (
        <form onSubmit={submit}>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Project type
            <select
              ref={projectRef}
              name="projectType"
              defaultValue={projectRef ? '' : 'Wedding'}
              required
            >
              <option value="" disabled>
                Choose a project
              </option>
              {[
                'Wedding',
                'Portraits',
                'Concert / Event',
                'Brand / Commercial',
                'Brand / Commercial — Spotlight',
                'Brand / Commercial — Signature',
                'Brand / Commercial — Collection',
                'Other',
              ].map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label>
            Preferred date (optional)
            <input name="date" placeholder="A day or a season" />
          </label>
          <label>
            What do you have in mind?
            <textarea name="message" rows={4} required />
          </label>
          <ValidationError errors={state.errors} />
          <button disabled={state.submitting}>
            {state.submitting ? 'Sending…' : 'Send inquiry ↗'}
          </button>
        </form>
      )}
    </section>
  )
}
