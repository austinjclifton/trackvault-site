import { FormEvent, useState } from 'react';
import type { ContactFieldLabels, ContactReasonOption } from '../data/appContent';
import SectionHeading from './SectionHeading';
import '../styles/contact.css';

type ContactSectionProps = {
  heading: string;
  description: string;
  labels: ContactFieldLabels;
  reasons: ContactReasonOption[];
  successMessage: string;
};

type FormValues = {
  name: string;
  email: string;
  reason: string;
  message: string;
};

type FormErrors = Partial<FormValues>;

const initialValues: FormValues = {
  name: '',
  email: '',
  reason: '',
  message: '',
};

function ContactSection({
  heading,
  description,
  labels,
  reasons,
  successMessage,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState('');

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.reason.trim()) {
      nextErrors.reason = 'Please choose what this message is about.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please enter a short message.';
    } else if (values.message.trim().length < 12) {
      nextErrors.message = 'Please add a little more detail so the request is useful.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('Please fix the highlighted fields before submitting.');
      return;
    }

    setStatusMessage(successMessage);
    setValues(initialValues);
  };

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="contact__layout">
        <SectionHeading title={heading} description={description} />

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <p className="contact-form__intro">
            One place for access requests, support questions, bug reports, and general product inquiries.
          </p>

          <div className="contact-form__field">
            <label htmlFor="name">{labels.name}</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => setValues({ ...values, name: event.target.value })}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name ? (
              <p className="contact-form__error" id="name-error">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="contact-form__field">
            <label htmlFor="email">{labels.email}</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email ? (
              <p className="contact-form__error" id="email-error">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="contact-form__field">
            <label htmlFor="reason">{labels.reason}</label>
            <select
              id="reason"
              name="reason"
              value={values.reason}
              onChange={(event) => setValues({ ...values, reason: event.target.value })}
              aria-invalid={Boolean(errors.reason)}
              aria-describedby={errors.reason ? 'reason-error' : undefined}
            >
              <option value="">Select a request type</option>
              {reasons.map((reason) => (
                <option key={reason.value} value={reason.value}>
                  {reason.label}
                </option>
              ))}
            </select>
            {errors.reason ? (
              <p className="contact-form__error" id="reason-error">
                {errors.reason}
              </p>
            ) : null}
          </div>

          <div className="contact-form__field">
            <label htmlFor="message">{labels.message}</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us what you need, what happened, or what kind of response would be most helpful."
              value={values.message}
              onChange={(event) => setValues({ ...values, message: event.target.value })}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message ? (
              <p className="contact-form__error" id="message-error">
                {errors.message}
              </p>
            ) : null}
          </div>

          <button className="button button--primary contact-form__submit" type="submit">
            {labels.submit}
          </button>

          <p className="contact-form__status" aria-live="polite">
            {statusMessage}
          </p>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
