import React, { useMemo, useRef, useState } from 'react';
import { City, Country, State } from 'country-state-city';
import {
  RegistrationFormErrors,
  RegistrationFormValues,
  validateRegistrationForm,
} from '../utils/registrationValidation';
import './RegistrationSection.css';

const INITIAL_VALUES: RegistrationFormValues = {
  name: '',
  dateOfBirth: '',
  alias: '',
  socialLink1: '',
  socialLink2: '',
  socialLink3: '',
  countryCode: '',
  stateCode: '',
  cityName: '',
  contactNumber: '',
  email: '',
  about: '',
};

type SubmitOutcome =
  | { kind: 'idle' }
  | { kind: 'submitted'; message: string }
  | { kind: 'no-backend'; message: string }
  | { kind: 'error'; message: string };

export const RegistrationSection: React.FC = () => {
  const [values, setValues] = useState<RegistrationFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegistrationFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome>({ kind: 'idle' });
  const submittingRef = useRef(false);

  const countries = useMemo(() => Country.getAllCountries(), []);

  const states = useMemo(() => {
    if (!values.countryCode) return [];
    return State.getStatesOfCountry(values.countryCode);
  }, [values.countryCode]);

  const cities = useMemo(() => {
    if (!values.countryCode) return [];
    if (states.length > 0) {
      if (!values.stateCode) return [];
      return City.getCitiesOfState(values.countryCode, values.stateCode);
    }
    return City.getCitiesOfCountry(values.countryCode) ?? [];
  }, [values.countryCode, values.stateCode, states.length]);

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const updateField = <K extends keyof RegistrationFormValues>(
    field: K,
    value: RegistrationFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (outcome.kind !== 'idle') {
      setOutcome({ kind: 'idle' });
    }
  };

  const handleCountryChange = (countryCode: string) => {
    // Reset state and city whenever country changes
    setValues((prev) => ({
      ...prev,
      countryCode,
      stateCode: '',
      cityName: '',
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.countryCode;
      delete next.stateCode;
      delete next.cityName;
      return next;
    });
    if (outcome.kind !== 'idle') {
      setOutcome({ kind: 'idle' });
    }
  };

  const handleStateChange = (stateCode: string) => {
    // Reset city whenever state changes
    setValues((prev) => ({
      ...prev,
      stateCode,
      cityName: '',
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.stateCode;
      delete next.cityName;
      return next;
    });
    if (outcome.kind !== 'idle') {
      setOutcome({ kind: 'idle' });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent duplicate submissions while processing
    if (submittingRef.current || isSubmitting) return;

    const validationErrors = validateRegistrationForm(values, {
      hasStates: states.length > 0,
      hasCities: cities.length > 0,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setOutcome({
        kind: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setOutcome({ kind: 'idle' });

    const selectedCountry = countries.find((c) => c.isoCode === values.countryCode);
    const selectedState = states.find((s) => s.isoCode === values.stateCode);

    const payload = {
      name: values.name.trim(),
      dateOfBirth: values.dateOfBirth,
      alias: values.alias.trim(),
      socialLinks: [values.socialLink1, values.socialLink2, values.socialLink3]
        .map((s) => s.trim())
        .filter(Boolean),
      country: selectedCountry?.name ?? values.countryCode,
      countryCode: values.countryCode,
      state: selectedState?.name ?? values.stateCode,
      stateCode: values.stateCode,
      city: values.cityName,
      contactNumber: values.contactNumber.trim(),
      email: values.email.trim(),
      about: values.about.trim(),
    };

    const endpoint = import.meta.env.VITE_REGISTRATION_ENDPOINT as string | undefined;

    try {
      if (!endpoint) {
        // Honest handling: no backend/database exists in this workspace yet
        await new Promise((resolve) => setTimeout(resolve, 450));
        setOutcome({
          kind: 'no-backend',
          message:
            'All fields passed validation, but no submission backend is configured yet (VITE_REGISTRATION_ENDPOINT is unset). Connect an API endpoint and database to store registrations.',
        });
        return;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setOutcome({
        kind: 'submitted',
        message: 'Your House of Swamp registration has been received.',
      });
    } catch (err) {
      setOutcome({
        kind: 'error',
        message:
          err instanceof Error
            ? `Submission failed: ${err.message}`
            : 'Submission failed. Please try again.',
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="registration" className="hos-reg" aria-labelledby="registration-heading">
      <div className="hos-container">
        <header className="hos-reg__header">
          <span className="hos-reg__eyebrow">COLLECTIVE INTAKE</span>
          <h2 id="registration-heading" className="hos-reg__title font-display">
            HOUSE OF SWAMP REGISTRATION
          </h2>
          <p className="hos-reg__subtitle">
            Complete all required fields below to submit your profile.
          </p>
        </header>

        <form className="hos-form" onSubmit={handleSubmit} noValidate>
          <div className="hos-form__grid">
            {/* 1. Name */}
            <div className="hos-field">
              <label htmlFor="hos-name" className="hos-field__label">
                1. Name <span className="hos-field__req">*</span>
              </label>
              <input
                id="hos-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(e) => updateField('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'hos-name-error' : undefined}
                placeholder="Full legal name"
                className={`hos-input ${errors.name ? 'hos-input--error' : ''}`}
              />
              {errors.name && (
                <p id="hos-name-error" className="hos-field__error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            {/* 2. Date of Birth */}
            <div className="hos-field">
              <label htmlFor="hos-dob" className="hos-field__label">
                2. Date of Birth <span className="hos-field__req">*</span>
              </label>
              <input
                id="hos-dob"
                name="dateOfBirth"
                type="date"
                max={todayIso}
                required
                value={values.dateOfBirth}
                onChange={(e) => updateField('dateOfBirth', e.target.value)}
                aria-invalid={Boolean(errors.dateOfBirth)}
                aria-describedby={errors.dateOfBirth ? 'hos-dob-error' : undefined}
                className={`hos-input ${errors.dateOfBirth ? 'hos-input--error' : ''}`}
              />
              {errors.dateOfBirth && (
                <p id="hos-dob-error" className="hos-field__error" role="alert">
                  {errors.dateOfBirth}
                </p>
              )}
            </div>

            {/* 3. Alias / Stage Name */}
            <div className="hos-field hos-field--full">
              <label htmlFor="hos-alias" className="hos-field__label">
                3. Alias / Stage Name <span className="hos-field__req">*</span>
              </label>
              <input
                id="hos-alias"
                name="alias"
                type="text"
                required
                value={values.alias}
                onChange={(e) => updateField('alias', e.target.value)}
                aria-invalid={Boolean(errors.alias)}
                aria-describedby={errors.alias ? 'hos-alias-error' : undefined}
                placeholder="Artist, DJ, producer, or collective alias"
                className={`hos-input ${errors.alias ? 'hos-input--error' : ''}`}
              />
              {errors.alias && (
                <p id="hos-alias-error" className="hos-field__error" role="alert">
                  {errors.alias}
                </p>
              )}
            </div>

            {/* 4. Social Links (3 separate fields; at least one mandatory) */}
            <fieldset className="hos-fieldset hos-field--full">
              <legend className="hos-field__label">
                4. Social Links <span className="hos-field__req">*</span>{' '}

              </legend>

              <div className="hos-social-grid">
                <div className="hos-field">
                  <label htmlFor="hos-social-1" className="hos-sublabel">
                    Social Link 1 <span className="hos-field__req">*</span>
                  </label>
                  <input
                    id="hos-social-1"
                    name="socialLink1"
                    type="url"
                    required
                    value={values.socialLink1}
                    onChange={(e) => updateField('socialLink1', e.target.value)}
                    aria-invalid={Boolean(errors.socialLink1)}
                    aria-describedby={errors.socialLink1 ? 'hos-social-1-error' : undefined}
                    placeholder="https://instagram.com/..."
                    className={`hos-input ${errors.socialLink1 ? 'hos-input--error' : ''}`}
                  />
                  {errors.socialLink1 && (
                    <p id="hos-social-1-error" className="hos-field__error" role="alert">
                      {errors.socialLink1}
                    </p>
                  )}
                </div>

                <div className="hos-field">
                  <label htmlFor="hos-social-2" className="hos-sublabel">
                    Social Link 2 <span className="hos-field__hint">(Optional)</span>
                  </label>
                  <input
                    id="hos-social-2"
                    name="socialLink2"
                    type="url"
                    value={values.socialLink2}
                    onChange={(e) => updateField('socialLink2', e.target.value)}
                    aria-invalid={Boolean(errors.socialLink2)}
                    aria-describedby={errors.socialLink2 ? 'hos-social-2-error' : undefined}
                    placeholder="https://instagram.com/..."
                    className={`hos-input ${errors.socialLink2 ? 'hos-input--error' : ''}`}
                  />
                  {errors.socialLink2 && (
                    <p id="hos-social-2-error" className="hos-field__error" role="alert">
                      {errors.socialLink2}
                    </p>
                  )}
                </div>

                <div className="hos-field">
                  <label htmlFor="hos-social-3" className="hos-sublabel">
                    Social Link 3 <span className="hos-field__hint">(Optional)</span>
                  </label>
                  <input
                    id="hos-social-3"
                    name="socialLink3"
                    type="url"
                    value={values.socialLink3}
                    onChange={(e) => updateField('socialLink3', e.target.value)}
                    aria-invalid={Boolean(errors.socialLink3)}
                    aria-describedby={errors.socialLink3 ? 'hos-social-3-error' : undefined}
                    placeholder="https://instagram.com/..."
                    className={`hos-input ${errors.socialLink3 ? 'hos-input--error' : ''}`}
                  />
                  {errors.socialLink3 && (
                    <p id="hos-social-3-error" className="hos-field__error" role="alert">
                      {errors.socialLink3}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* 5. Country */}
            <div className="hos-field hos-field--third">
              <label htmlFor="hos-country" className="hos-field__label">
                5. Country <span className="hos-field__req">*</span>
              </label>
              <select
                id="hos-country"
                name="countryCode"
                required
                value={values.countryCode}
                onChange={(e) => handleCountryChange(e.target.value)}
                aria-invalid={Boolean(errors.countryCode)}
                aria-describedby={errors.countryCode ? 'hos-country-error' : undefined}
                className={`hos-select ${errors.countryCode ? 'hos-input--error' : ''}`}
              >
                <option value="">Select country</option>
                {countries.map((country) => (
                  <option key={country.isoCode} value={country.isoCode}>
                    {country.name}
                  </option>
                ))}
              </select>
              {errors.countryCode && (
                <p id="hos-country-error" className="hos-field__error" role="alert">
                  {errors.countryCode}
                </p>
              )}
            </div>

            {/* 6. State */}
            <div className="hos-field hos-field--third">
              <label htmlFor="hos-state" className="hos-field__label">
                6. State {states.length > 0 && <span className="hos-field__req">*</span>}
              </label>
              <select
                id="hos-state"
                name="stateCode"
                disabled={!values.countryCode || states.length === 0}
                required={states.length > 0}
                value={values.stateCode}
                onChange={(e) => handleStateChange(e.target.value)}
                aria-invalid={Boolean(errors.stateCode)}
                aria-describedby={errors.stateCode ? 'hos-state-error' : undefined}
                className={`hos-select ${errors.stateCode ? 'hos-input--error' : ''}`}
              >
                <option value="">
                  {!values.countryCode
                    ? 'Select country first'
                    : states.length === 0
                      ? 'No states listed'
                      : 'Select state'}
                </option>
                {states.map((state) => (
                  <option key={state.isoCode} value={state.isoCode}>
                    {state.name}
                  </option>
                ))}
              </select>
              {errors.stateCode && (
                <p id="hos-state-error" className="hos-field__error" role="alert">
                  {errors.stateCode}
                </p>
              )}
            </div>

            {/* 7. City */}
            <div className="hos-field hos-field--third">
              <label htmlFor="hos-city" className="hos-field__label">
                7. City {cities.length > 0 && <span className="hos-field__req">*</span>}
              </label>
              <select
                id="hos-city"
                name="cityName"
                disabled={
                  !values.countryCode ||
                  (states.length > 0 && !values.stateCode) ||
                  cities.length === 0
                }
                required={cities.length > 0}
                value={values.cityName}
                onChange={(e) => updateField('cityName', e.target.value)}
                aria-invalid={Boolean(errors.cityName)}
                aria-describedby={errors.cityName ? 'hos-city-error' : undefined}
                className={`hos-select ${errors.cityName ? 'hos-input--error' : ''}`}
              >
                <option value="">
                  {!values.countryCode
                    ? 'Select country first'
                    : states.length > 0 && !values.stateCode
                      ? 'Select state first'
                      : cities.length === 0
                        ? 'No cities listed'
                        : 'Select city'}
                </option>
                {cities.map((city, idx) => (
                  <option key={`${city.name}-${city.latitude ?? idx}`} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
              {errors.cityName && (
                <p id="hos-city-error" className="hos-field__error" role="alert">
                  {errors.cityName}
                </p>
              )}
            </div>

            {/* 8. Contact Number */}
            <div className="hos-field">
              <label htmlFor="hos-phone" className="hos-field__label">
                8. Contact Number <span className="hos-field__req">*</span>
              </label>
              <input
                id="hos-phone"
                name="contactNumber"
                type="tel"
                autoComplete="tel"
                required
                value={values.contactNumber}
                onChange={(e) => updateField('contactNumber', e.target.value)}
                aria-invalid={Boolean(errors.contactNumber)}
                aria-describedby={errors.contactNumber ? 'hos-phone-error' : undefined}
                placeholder="+91 98765 43210"
                className={`hos-input ${errors.contactNumber ? 'hos-input--error' : ''}`}
              />
              {errors.contactNumber && (
                <p id="hos-phone-error" className="hos-field__error" role="alert">
                  {errors.contactNumber}
                </p>
              )}
            </div>

            {/* 9. Email ID */}
            <div className="hos-field">
              <label htmlFor="hos-email" className="hos-field__label">
                9. Email ID <span className="hos-field__req">*</span>
              </label>
              <input
                id="hos-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'hos-email-error' : undefined}
                placeholder="you@gmail.com"
                className={`hos-input ${errors.email ? 'hos-input--error' : ''}`}
              />
              {errors.email && (
                <p id="hos-email-error" className="hos-field__error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* 10. About Yourself */}
            <div className="hos-field hos-field--full">
              <label htmlFor="hos-about" className="hos-field__label">
                10. About Yourself <span className="hos-field__req">*</span>
              </label>
              <textarea
                id="hos-about"
                name="about"
                rows={4}
                required
                value={values.about}
                onChange={(e) => updateField('about', e.target.value)}
                aria-invalid={Boolean(errors.about)}
                aria-describedby={errors.about ? 'hos-about-error' : undefined}
                placeholder="Your sound, influences, releases, or what draws you to House of Swamp..."
                className={`hos-textarea ${errors.about ? 'hos-input--error' : ''}`}
              />
              {errors.about && (
                <p id="hos-about-error" className="hos-field__error" role="alert">
                  {errors.about}
                </p>
              )}
            </div>
          </div>

          {outcome.kind !== 'idle' && (
            <div
              className={`hos-form__status hos-form__status--${outcome.kind}`}
              role="status"
              aria-live="polite"
            >
              {outcome.message}
            </div>
          )}

          <div className="hos-form__actions">
            <button
              type="submit"
              disabled={isSubmitting}
              className="hos-submit-btn font-display"
            >
              {isSubmitting ? 'SUBMITTING...' : 'SUBMIT REGISTRATION'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
