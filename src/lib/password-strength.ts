export interface PasswordStrength {
  score: number;
  label: string;
  color: string;
  width: string;
}

export function getPasswordStrength(password: string): PasswordStrength {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels: PasswordStrength[] = [
    { score: 0, label: "Weak", color: "bg-red-500", width: "w-1/4" },
    { score: 1, label: "Fair", color: "bg-orange-500", width: "w-2/4" },
    { score: 2, label: "Good", color: "bg-amber-500", width: "w-3/4" },
    { score: 3, label: "Strong", color: "bg-emerald-500", width: "w-full" },
    { score: 4, label: "Strong", color: "bg-emerald-500", width: "w-full" },
  ];

  if (!password) {
    return { score: 0, label: "", color: "bg-muted", width: "w-0" };
  }

  return levels[Math.min(score, 4)];
}
