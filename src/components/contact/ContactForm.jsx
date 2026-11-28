import { useState } from 'react';
import { Send } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { sendContactMessage } from '../../services/api.js';

const initialValues = { name: '', email: '', subject: '', message: '' };

function validate({ name, email, subject, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (!subject.trim()) errors.subject = 'Enter a subject.';
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.';
  return errors;
}

const inputClass =
  'w-full rounded-2xl border border-cream/15 bg-midnight/50 px-4 py-3 text-cream placeholder:text-beige/40 transition-colors focus:border-coral aria-[invalid=true]:border-coral';

function Field({ id, label, error, multiline = false, ...props }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-cream">{label}</label>
      <Tag
        id={id}
        name={id}
        className={inputClass}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        {...(multiline ? { rows: 5 } : {})}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-coral">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await sendContactMessage(values);
      setValues(initialValues);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
        <Field id="email" label="Email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
      </div>
      <Field id="subject" label="Subject" value={values.subject} onChange={handleChange} error={errors.subject} />
      <Field id="message" label="Message" multiline value={values.message} onChange={handleChange} error={errors.message} />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" icon={Send} disabled={status === 'sending'} className="min-w-44">
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </Button>
        <p role="status" aria-live="polite" className={`text-sm ${status === 'error' ? 'text-coral' : 'text-cream'}`}>
          {status === 'success' && 'Thanks, your message has been sent.'}
          {status === 'error' && "Your message couldn't be sent. Please try again in a moment."}
        </p>
      </div>
    </form>
  );
}
