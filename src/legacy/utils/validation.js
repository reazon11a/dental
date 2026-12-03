export function validateName(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter your full name.';
  }
  if (trimmed.length < 2) {
    return 'Please enter at least 2 characters for your name.';
  }
  return '';
}

export function validatePhone(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter a phone number where we can reach you.';
  }
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return 'Please enter a valid phone number (7 to 15 digits).';
  }
  return '';
}

export function validateOptionalEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return '';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return 'Please enter a valid email address (for example, name@example.com).';
  }
  return '';
}

export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
