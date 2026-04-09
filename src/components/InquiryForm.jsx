import { useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  travelDate: '',
  travelers: '',
  budget: '',
  message: '',
}

function InquiryForm({ compact = false }) {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <form className={`inquiry-form ${compact ? 'inquiry-form--compact' : ''}`} onSubmit={handleSubmit}>
      <div className="form-grid">
        {[
          ['name', 'Name', 'text'],
          ['email', 'Email', 'email'],
          ['phone', 'Phone', 'tel'],
          ['destination', 'Destination Interest', 'text'],
          ['travelDate', 'Travel Date', 'date'],
          ['travelers', 'Number of Travelers', 'number'],
        ].map(([name, label, type]) => (
          <label key={name} className="field">
            <span>{label}</span>
            <input type={type} name={name} value={form[name]} onChange={handleChange} required={name !== 'phone'} />
          </label>
        ))}

        <label className="field">
          <span>Budget Range</span>
          <select name="budget" value={form.budget} onChange={handleChange} required>
            <option value="">Select a range</option>
            <option value="$5,000 - $10,000">$5,000 - $10,000</option>
            <option value="$10,000 - $20,000">$10,000 - $20,000</option>
            <option value="$20,000+">$20,000+</option>
          </select>
        </label>

        <label className="field field--full">
          <span>Message</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            placeholder="Tell us about the type of journey you want, the atmosphere you love, and any must-have experiences."
            required
          />
        </label>
      </div>

      <button className="button button--primary" type="submit">
        Send Inquiry
      </button>
      {submitted ? (
        <p className="form-note">Inquiry captured. This form is ready to connect to your CRM, API, or email workflow.</p>
      ) : (
        <p className="form-note">A travel designer will usually respond with an initial concept within 24 hours.</p>
      )}
    </form>
  )
}

export default InquiryForm

