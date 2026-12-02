import { useRef, useState } from 'react';
import { ValidationError, useForm } from '@formspree/react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getTelHref,
  getWhatsAppHref,
} from '../config/clinic';
import { CALLBACK_INTERESTS, PREFERRED_TIMES } from '../data/clinicData';
import { validateName, validatePhone } from '../utils/validation';
import { Reveal } from './Reveal';

const INITIAL_CALLBACK = {
  name: '',
  phone: '',
  interest: CALLBACK_INTERESTS[0],
  preferredContactTime: PREFERRED_TIMES[0],
};

function FormspreeCallbackForm({
  formId,
  values,
  errors,
  onFieldChange,
  onFieldBlur,
  onValidateAll,
  onResetValues,
  formRef,
}) {
  const [state, handleSubmit, resetFormspree] = useForm(formId, {
    data: {
      formType: 'Quick Callback Request',
      _subject: `Callback Request — ${values.interest}`,
    },
  });

  if (state.succeeded) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-teal/30 bg-cream p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-teal"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-display text-xl font-semibold text-charcoal">
              Callback Request Sent
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-accessible">
              Thank you, <span className="font-medium text-charcoal">{values.name}</span>.
              Our team will reach out to{' '}
              <span className="font-medium text-charcoal">{values.phone}</span>{' '}
              during your preferred window ({values.preferredContactTime}).
            </p>
            <button
              type="button"
              onClick={() => {
                resetFormspree();
                onResetValues();
              }}
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl border border-border-subtle bg-ivory px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:border-teal/40"
            >
              Send Another Callback Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    if (state.submitting) return;
    if (!onValidateAll()) return;
    await handleSubmit(event);
  };

  return (
    <CallbackFormFields
      formRef={formRef}
      values={values}
      errors={errors}
      submitting={state.submitting}
      serverError={
        state.errors ? (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">Unable to send callback request.</p>
              <ValidationError
                errors={state.errors}
                className="mt-1 text-xs text-red-800"
              />
            </div>
          </div>
        ) : null
      }
      onFieldChange={onFieldChange}
      onFieldBlur={onFieldBlur}
      onSubmit={onSubmit}
    />
  );
}

function UnconfiguredCallbackForm({
  values,
  errors,
  onFieldChange,
  onFieldBlur,
  onValidateAll,
  formRef,
}) {
  const [configNotice, setConfigNotice] = useState(false);

  const onSubmit = (event) => {
    event.preventDefault();
    if (!onValidateAll()) return;
    setConfigNotice(true);
  };

  const personalizedMsg = `Hello! I would like someone from your clinic to call me back regarding ${values.interest}.${
    values.name ? ` Name: ${values.name}.` : ''
  }`;

  return (
    <CallbackFormFields
      formRef={formRef}
      values={values}
      errors={errors}
      submitting={false}
      serverError={
        configNotice ? (
          <div
            role="alert"
            className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
          >
            <p className="font-semibold">
              Callback email endpoint is not configured yet.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-900">
              Add{' '}
              <code className="rounded bg-amber-100 px-1 py-0.5">
                VITE_FORMSPREE_CALLBACK_ID
              </code>{' '}
              to deliver callback requests directly to{' '}
              <span className="font-medium">{CLINIC_CONFIG.email}</span>, or
              reach us directly below:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={getWhatsAppHref(personalizedMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-forest"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request Callback on WhatsApp</span>
              </a>
              <a
                href={getTelHref()}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-ivory"
              >
                <span>Call Now</span>
              </a>
            </div>
          </div>
        ) : null
      }
      onFieldChange={onFieldChange}
      onFieldBlur={onFieldBlur}
      onSubmit={onSubmit}
    />
  );
}

function CallbackFormFields({
  formRef,
  values,
  errors,
  submitting,
  serverError,
  onFieldChange,
  onFieldBlur,
  onSubmit,
}) {
  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="callback-heading"
      className="space-y-4"
    >
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="visually-hidden"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cb-name"
            className="block text-sm font-medium text-charcoal"
          >
            Name <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <input
            id="cb-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Your name"
            value={values.name}
            onChange={(e) => onFieldChange('name', e.target.value)}
            onBlur={() => onFieldBlur('name')}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'cb-name-error' : undefined}
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-cream px-4 py-3 text-charcoal placeholder:text-muted/80 transition-colors ${
              errors.name
                ? 'border-red-600'
                : 'border-border-subtle focus:border-teal'
            }`}
          />
          {errors.name && (
            <p
              id="cb-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cb-phone"
            className="block text-sm font-medium text-charcoal"
          >
            Phone Number <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <input
            id="cb-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            placeholder="+1 (555) 234-5678"
            value={values.phone}
            onChange={(e) => onFieldChange('phone', e.target.value)}
            onBlur={() => onFieldBlur('phone')}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={errors.phone ? 'cb-phone-error' : undefined}
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-cream px-4 py-3 text-charcoal placeholder:text-muted/80 transition-colors ${
              errors.phone
                ? 'border-red-600'
                : 'border-border-subtle focus:border-teal'
            }`}
          />
          {errors.phone && (
            <p
              id="cb-phone-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cb-interest"
            className="block text-sm font-medium text-charcoal"
          >
            What are you interested in?
          </label>
          <select
            id="cb-interest"
            name="interest"
            value={values.interest}
            onChange={(e) => onFieldChange('interest', e.target.value)}
            className="mt-1.5 block min-h-12 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 text-charcoal transition-colors focus:border-teal"
          >
            {CALLBACK_INTERESTS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="cb-contact-time"
            className="block text-sm font-medium text-charcoal"
          >
            Preferred contact time
          </label>
          <select
            id="cb-contact-time"
            name="preferredContactTime"
            value={values.preferredContactTime}
            onChange={(e) =>
              onFieldChange('preferredContactTime', e.target.value)
            }
            className="mt-1.5 block min-h-12 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 text-charcoal transition-colors focus:border-teal"
          >
            {PREFERRED_TIMES.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {serverError}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Request a Callback</span>
            </>
          )}
        </button>

        <a
          href={getWhatsAppHref(WHATSAPP_MESSAGES.callback)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-teal"
        >
          <MessageCircle className="h-4 w-4 text-teal" aria-hidden="true" />
          <span>Or request callback via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}

export function CallbackSection() {
  const [values, setValues] = useState(INITIAL_CALLBACK);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const validateField = (field, val) => {
    if (field === 'name') return validateName(val);
    if (field === 'phone') return validatePhone(val);
    return '';
  };

  const handleFieldChange = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, nextValue) }));
    }
  };

  const handleFieldBlur = (field) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const validateAll = () => {
    const nextErrors = {
      name: validateName(values.name),
      phone: validatePhone(values.phone),
    };
    setErrors(nextErrors);

    const firstInvalid = ['name', 'phone'].find((key) => nextErrors[key]);
    if (firstInvalid && formRef.current) {
      formRef.current.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return false;
    }
    return true;
  };

  const callbackFormId =
    CLINIC_CONFIG.formspreeCallbackId || CLINIC_CONFIG.formspreeAppointmentId;

  return (
    <section
      id="callback"
      className="border-t border-border-subtle bg-ivory py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-border-subtle bg-cream p-6 shadow-[0_8px_24px_rgba(37,43,41,0.04)] sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium tracking-wide text-teal">
                  Quick Guidance
                </p>
                <h2
                  id="callback-heading"
                  className="mt-2 font-display text-2xl font-semibold leading-tight text-charcoal sm:text-3xl"
                >
                  Need Help Choosing a Treatment?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-accessible">
                  Leave your number and our team will get in touch with you.
                </p>
              </div>

              <div className="lg:col-span-7">
                {callbackFormId ? (
                  <FormspreeCallbackForm
                    formId={callbackFormId}
                    values={values}
                    errors={errors}
                    onFieldChange={handleFieldChange}
                    onFieldBlur={handleFieldBlur}
                    onValidateAll={validateAll}
                    onResetValues={() => {
                      setValues(INITIAL_CALLBACK);
                      setErrors({});
                    }}
                    formRef={formRef}
                  />
                ) : (
                  <UnconfiguredCallbackForm
                    values={values}
                    errors={errors}
                    onFieldChange={handleFieldChange}
                    onFieldBlur={handleFieldBlur}
                    onValidateAll={validateAll}
                    formRef={formRef}
                  />
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
