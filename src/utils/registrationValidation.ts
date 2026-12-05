export interface RegistrationFormValues {
  name: string;
  dateOfBirth: string;
  alias: string;
  socialLink1: string;
  socialLink2: string;
  socialLink3: string;
  countryCode: string;
  stateCode: string;
  cityName: string;
  contactNumber: string;
  email: string;
  about: string;
}

export type RegistrationFormErrors = Partial<Record<keyof RegistrationFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidPhoneNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) return false;
  const digitsOnly = trimmed.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

export function validateRegistrationForm(
  values: RegistrationFormValues,
  options: { hasStates: boolean; hasCities: boolean },
): RegistrationFormErrors {
  const errors: RegistrationFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!values.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else {
    const dob = new Date(values.dateOfBirth);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = 'Please enter a valid date.';
    } else if (dob >= today) {
      errors.dateOfBirth = 'Date of birth must be in the past.';
    }
  }

  if (!values.alias.trim()) {
    errors.alias = 'Alias / Stage Name is required.';
  }

  // At least one social link is mandatory (Social Link 1)
  if (!values.socialLink1.trim()) {
    errors.socialLink1 = 'At least one social link is required.';
  } else if (!isValidHttpUrl(values.socialLink1)) {
    errors.socialLink1 = 'Enter a valid URL starting with https:// or http://.';
  }

  if (values.socialLink2.trim() && !isValidHttpUrl(values.socialLink2)) {
    errors.socialLink2 = 'Enter a valid URL starting with https:// or http://.';
  }

  if (values.socialLink3.trim() && !isValidHttpUrl(values.socialLink3)) {
    errors.socialLink3 = 'Enter a valid URL starting with https:// or http://.';
  }

  if (!values.countryCode) {
    errors.countryCode = 'Please select a country.';
  }

  if (options.hasStates && !values.stateCode) {
    errors.stateCode = 'Please select a state or region.';
  }

  if (options.hasCities && !values.cityName) {
    errors.cityName = 'Please select a city.';
  }

  if (!values.contactNumber.trim()) {
    errors.contactNumber = 'Contact number is required.';
  } else if (!isValidPhoneNumber(values.contactNumber)) {
    errors.contactNumber = 'Enter a valid phone number (7–15 digits, optional + prefix).';
  }

  if (!values.email.trim()) {
    errors.email = 'Email ID is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.about.trim()) {
    errors.about = 'Tell us a bit about yourself and your sound.';
  } else if (values.about.trim().length < 15) {
    errors.about = 'Please write at least 15 characters.';
  }

  return errors;
}
