export const LIMITS = { maxReps: 1000, maxWeightKg: 1000, maxSetsAtOnce: 20 };

export function validateEmail(email: string): string | null {
  const e = email.trim();
  if (!e) return "Enter your email.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
    return "Enter a valid email address.";
  return null;
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    return "Password must include a letter and a number.";
  return null;
}

export function validateSetInput(
  reps: number,
  weightKg: number,
): string | null {
  if (!Number.isInteger(reps) || reps < 1 || reps > LIMITS.maxReps)
    return `Reps must be a whole number from 1 to ${LIMITS.maxReps}.`;
  if (
    !Number.isFinite(weightKg) ||
    weightKg < 0 ||
    weightKg > LIMITS.maxWeightKg
  )
    return `Weight must be between 0 and ${LIMITS.maxWeightKg} kg.`;
  return null;
}
