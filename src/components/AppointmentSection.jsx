import { useRef, useState } from 'react';
import { ValidationError, useForm } from '@formspree/react';
import {
  AlertCircle,
  CalendarCheck,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getTelHref,
  getWhatsAppHref,
} from '../config/clinic';
import { TREATMENTS } from '../data/clinicData';
import {
  getTodayIsoDate,
  validateName,
  validateOptionalEmail,
  validatePhone,
} from '../utils/validation';
import { Reveal } from './Reveal';

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  treatment: TREATMENTS[0].title,
  preferredDate: '',
  preferredTime: '',
  message: '',
};

const WEEKDAY_TIME_SLOTS = [
  'Morning (8:30 AM – 12:00 PM)',
  'Midday (12:00 PM – 3:00 PM)',
  'Afternoon (3:00 PM – 6:00 PM)',
];

const FRIDAY_TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Midday (12:00 PM – 2:00 PM)',
];

function getPreferredTimeSlots(date) {
  if (!date) return [];

  const day = new Date(`${date}T00:00:00`).getDay();
  if (day === 5) return FRIDAY_TIME_SLOTS;
  if (day === 6) return [];
  return WEEKDAY_TIME_SLOTS;
}

function FormspreeAppointmentForm({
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
      formType: 'Appointment Request',
      _subject: `New Appointment Request — ${values.treatment || 'Dental Visit'}`,
    },
  });

  if (state.succeeded) {
    return (
      <AppointmentSuccessCard
        values={values}
        onReset={() => {
          resetFormspree();
          onResetValues();
        }}
      />
    );
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    if (state.submitting) return;
    if (!onValidateAll()) return;
    await handleSubmit(event);
  };

  return (
    <AppointmentFormFields
      formRef={formRef}
      values={values}
      errors={errors}
      submitting={state.submitting}
      serverError={
        state.errors ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">
                We couldn&apos;t send your request right now.
              </p>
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

function UnconfiguredAppointmentForm({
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

  const personalizedWhatsApp = `Hello! I would like to inquire about booking a dental appointment for ${values.treatment}.${
    values.preferredDate ? ` Preferred date: ${values.preferredDate}.` : ''
  }${values.fullName ? ` Name: ${values.fullName}.` : ''}`;

  return (
    <AppointmentFormFields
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
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-800"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">
                  Online email delivery is not configured yet.
                </p>
                <p className="mt-1 leading-relaxed text-amber-900">
                  Set{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                    VITE_FORMSPREE_APPOINTMENT_ID
                  </code>{' '}
                  in your environment to route requests directly to{' '}
                  <span className="font-medium">{CLINIC_CONFIG.email}</span>.
                  In the meantime, send your prefilled request via WhatsApp or
                  call our front desk.
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={getWhatsAppHref(personalizedWhatsApp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-forest"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={getTelHref()}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-ivory"
                  >
                    <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                    <span>Call {CLINIC_CONFIG.phone}</span>
                  </a>
                </div>
              </div>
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

function AppointmentSuccessCard({ values, onReset }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-teal/30 bg-ivory p-6 sm:p-8"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal text-cream">
        <CalendarCheck className="h-6 w-6" aria-hidden="true" />
      </div>

      <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">
        Appointment Request Received
      </h3>
      <p className="mt-3 text-base leading-relaxed text-muted-accessible">
        Thank you, <span className="font-medium text-charcoal">{values.fullName}</span>.
        We have received your request for{' '}
        <span className="font-medium text-charcoal">{values.treatment}</span>.
        Please note this is an appointment request—our clinic coordinator will
        contact you at{' '}
        <span className="font-medium text-charcoal">{values.phone}</span> to
        confirm available times.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border-subtle bg-cream px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-teal/50"
        >
          Submit Another Request
        </button>
        <a
          href={getWhatsAppHref(WHATSAPP_MESSAGES.appointment)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-forest"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Message Front Desk</span>
        </a>
      </div>
    </div>
  );
}

function AppointmentFormFields({
  formRef,
  values,
  errors,
  submitting,
  serverError,
  onFieldChange,
  onFieldBlur,
  onSubmit,
}) {
  const minDate = getTodayIsoDate();
  const preferredTimeSlots = getPreferredTimeSlots(values.preferredDate);

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="appointment-heading"
      className="space-y-5"
    >
      {/* Honeypot field for spam protection */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="visually-hidden"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="appt-full-name"
            className="block text-sm font-medium text-charcoal"
          >
            Full Name <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <input
            id="appt-full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Ajay Sharma"
            value={values.fullName}
            onChange={(e) => onFieldChange('fullName', e.target.value)}
            onBlur={() => onFieldBlur('fullName')}
            aria-invalid={errors.fullName ? 'true' : undefined}
            aria-describedby={errors.fullName ? 'appt-name-error' : undefined}
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-cream px-4 py-3 text-charcoal placeholder:text-muted/80 transition-colors ${
              errors.fullName
                ? 'border-red-600'
                : 'border-border-subtle focus:border-teal'
            }`}
          />
          {errors.fullName && (
            <p
              id="appt-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="appt-phone"
            className="block text-sm font-medium text-charcoal"
          >
            Phone Number <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <input
            id="appt-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            placeholder="+977 9814981693"
            value={values.phone}
            onChange={(e) => onFieldChange('phone', e.target.value)}
            onBlur={() => onFieldBlur('phone')}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={errors.phone ? 'appt-phone-error' : undefined}
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-cream px-4 py-3 text-charcoal placeholder:text-muted/80 transition-colors ${
              errors.phone
                ? 'border-red-600'
                : 'border-border-subtle focus:border-teal'
            }`}
          />
          {errors.phone && (
            <p
              id="appt-phone-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="appt-email"
            className="block text-sm font-medium text-charcoal"
          >
            Email <span className="font-normal text-muted-accessible">(optional)</span>
          </label>
          <input
            id="appt-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => onFieldChange('email', e.target.value)}
            onBlur={() => onFieldBlur('email')}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'appt-email-error' : undefined}
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-cream px-4 py-3 text-charcoal placeholder:text-muted/80 transition-colors ${
              errors.email
                ? 'border-red-600'
                : 'border-border-subtle focus:border-teal'
            }`}
          />
          {errors.email && (
            <p
              id="appt-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="appt-treatment"
            className="block text-sm font-medium text-charcoal"
          >
            Preferred Treatment
          </label>
          <select
            id="appt-treatment"
            name="treatment"
            value={values.treatment}
            onChange={(e) => onFieldChange('treatment', e.target.value)}
            className="mt-1.5 block min-h-12 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 text-charcoal transition-colors focus:border-teal"
          >
            {TREATMENTS.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="General Consultation / Not Sure">
              General Consultation / Not Sure
            </option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="appt-date"
            className="block text-sm font-medium text-charcoal"
          >
            Preferred Appointment Date
          </label>
          <p id="appt-date-hint" className="mt-1 text-xs text-muted-accessible">
            Open Sunday–Friday; closed Saturdays.
          </p>
          <input
            id="appt-date"
            name="preferredDate"
            type="date"
            min={minDate}
            value={values.preferredDate}
            onChange={(e) => onFieldChange('preferredDate', e.target.value)}
            onBlur={() => onFieldBlur('preferredDate')}
            aria-invalid={errors.preferredDate ? 'true' : undefined}
            aria-describedby={
              errors.preferredDate
                ? 'appt-date-hint appt-date-error'
                : 'appt-date-hint'
            }
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-cream px-4 py-3 text-charcoal transition-colors focus:border-teal ${
              errors.preferredDate ? 'border-red-600' : 'border-border-subtle'
            }`}
          />
          {errors.preferredDate && (
            <p
              id="appt-date-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="appt-time"
            className="block text-sm font-medium text-charcoal"
          >
            Preferred Time
          </label>
          <select
            id="appt-time"
            name="preferredTime"
            value={values.preferredTime}
            onChange={(e) => onFieldChange('preferredTime', e.target.value)}
            disabled={!preferredTimeSlots.length}
            className="mt-1.5 block min-h-12 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 text-charcoal transition-colors focus:border-teal disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="">
              {values.preferredDate
                ? 'No time preference'
                : 'Choose a date to see available times'}
            </option>
            {preferredTimeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="appt-message"
          className="block text-sm font-medium text-charcoal"
        >
          Additional Message{' '}
          <span className="font-normal text-muted-accessible">(optional)</span>
        </label>
        <textarea
          id="appt-message"
          name="message"
          rows={3}
          placeholder="Share any symptoms, questions, or comfort preferences..."
          value={values.message}
          onChange={(e) => onFieldChange('message', e.target.value)}
          className="mt-1.5 block min-h-24 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 text-charcoal placeholder:text-muted/80 transition-colors focus:border-teal"
        />
      </div>

      {serverError}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3 text-base font-medium text-cream shadow-[0_2px_10px_rgba(35,76,71,0.12)] transition-colors hover:bg-forest disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2
                className="h-4 w-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>Sending Request...</span>
            </>
          ) : (
            <span>Request an Appointment</span>
          )}
        </button>

        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-accessible">
          <Clock
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal"
            aria-hidden="true"
          />
          <span>
            This submits an appointment request, not an instant confirmed slot.
            Our clinic staff will contact you to confirm availability.
          </span>
        </p>
      </div>
    </form>
  );
}

export function AppointmentSection({
  selectedTreatment,
  onTreatmentChange,
}) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const activeValues = {
    ...values,
    treatment: selectedTreatment || values.treatment,
  };

  const validateField = (field, val) => {
    if (field === 'fullName') return validateName(val);
    if (field === 'phone') return validatePhone(val);
    if (field === 'email') return validateOptionalEmail(val);
    if (field === 'preferredDate' && val) {
      const selectedDate = new Date(`${val}T00:00:00`);
      if (!Number.isNaN(selectedDate.getTime()) && selectedDate.getDay() === 6) {
        return 'The clinic is closed Saturdays. Choose a date Sunday through Friday.';
      }
    }
    return '';
  };

  const handleFieldChange = (field, nextValue) => {
    if (field === 'treatment') {
      onTreatmentChange?.(nextValue);
    }
    setValues((prev) => ({
      ...prev,
      [field]: nextValue,
      ...(field === 'preferredDate' ? { preferredTime: '' } : {}),
    }));
    if (errors[field]) {
      const nextErr = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleFieldBlur = (field) => {
    const err = validateField(field, activeValues[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const validateAll = () => {
    const nextErrors = {
      fullName: validateName(activeValues.fullName),
      phone: validatePhone(activeValues.phone),
      email: validateOptionalEmail(activeValues.email),
      preferredDate: validateField('preferredDate', activeValues.preferredDate),
    };
    setErrors(nextErrors);

    const firstInvalidField = ['fullName', 'phone', 'email', 'preferredDate'].find(
      (key) => nextErrors[key]
    );

    if (firstInvalidField && formRef.current) {
      const target = formRef.current.querySelector(`[name="${firstInvalidField}"]`);
      target?.focus();
      return false;
    }

    return true;
  };

  return (
    <section
      id="appointment"
      className="border-t border-border-subtle bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Guidance & Direct Channel Column */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-teal">
              Book a Visit
            </p>
            <h2
              id="appointment-heading"
              className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl"
            >
              Request an Appointment at a Time That Suits You.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-accessible">
              Share your preferred treatment and window. Our front desk reviews
              every request personally and follows up promptly to confirm your
              exact appointment time.
            </p>

            <div className="mt-8 rounded-2xl border border-border-subtle bg-cream p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal">
                Prefer to message directly?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-accessible">
                Chat with our patient coordinator on WhatsApp for quick
                scheduling questions or call us during clinic hours.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={getWhatsAppHref(WHATSAPP_MESSAGES.appointment)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-teal/35 bg-cream px-5 py-3 text-sm font-semibold text-forest transition-colors hover:border-teal hover:bg-teal hover:text-cream"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book Inquiry via WhatsApp</span>
                </a>

                <a
                  href={getTelHref()}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-cream px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:bg-ivory"
                >
                  <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>Call {CLINIC_CONFIG.phone}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="rounded-2xl border border-border-subtle bg-cream p-6 shadow-[0_10px_30px_rgba(37,43,41,0.04)] sm:p-8">
              {CLINIC_CONFIG.formspreeAppointmentId ? (
                <FormspreeAppointmentForm
                  formId={CLINIC_CONFIG.formspreeAppointmentId}
                  values={activeValues}
                  errors={errors}
                  onFieldChange={handleFieldChange}
                  onFieldBlur={handleFieldBlur}
                  onValidateAll={validateAll}
                  onResetValues={() => {
                    setValues(INITIAL_VALUES);
                    onTreatmentChange?.(INITIAL_VALUES.treatment);
                    setErrors({});
                  }}
                  formRef={formRef}
                />
              ) : (
                <UnconfiguredAppointmentForm
                  values={activeValues}
                  errors={errors}
                  onFieldChange={handleFieldChange}
                  onFieldBlur={handleFieldBlur}
                  onValidateAll={validateAll}
                  formRef={formRef}
                />
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
