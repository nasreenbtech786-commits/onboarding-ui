export function validateLoginForm(email, password) {
  if (!email || !email.includes('@')) return 'Enter a valid email.';
  if (!password || password.length < 6) return 'Password must be at least 6 characters.';
  return null;
}
export function validateSignupForm(form) {
  if (!form.name?.trim())        return 'Full name is required.';
  if (!form.email?.includes('@'))return 'Valid email is required.';
  if (form.password?.length < 6) return 'Password must be at least 6 characters.';
  if (form.password !== form.confirm) return 'Passwords do not match.';
  return null;
}
export function validateStudentInfoStep(form) {
  if (!form.name?.trim())  return 'Student name is required.';
  if (!form.email?.includes('@')) return 'Valid email is required.';
  if (!form.roll?.trim())  return 'Roll number is required.';
  return null;
}
export function validateCredentialsStep(form) {
  if (!form.password || form.password.length < 6) return 'Password must be at least 6 characters.';
  return null;
}