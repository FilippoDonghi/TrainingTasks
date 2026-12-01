export const isEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

export function isPhoneNumber(phone: string) {
  const formatted = phone.replace(/\((\d+)\)/g, ' $1 ').trim()
  if (!/^\+?\d+(?:(?: +| *[.-] *)\d+)*$/.test(formatted)) return false

  const digits = formatted.replace(/\D/g, '')
  if (formatted.startsWith('+') && digits.startsWith('0')) return false

  return digits.length >= 7 && digits.length <= 15 && /[1-9]/.test(digits)
}

export function isAdult(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false

  const [year, month, day] = date.split('-').map(Number)
  const birthday = new Date(`${date}T00:00:00`)
  if (!year || birthday.getFullYear() !== year || birthday.getMonth() + 1 !== month || birthday.getDate() !== day) return false

  const today = new Date()
  const birthdayThisYear = new Date(today.getFullYear(), month - 1, day)
  const age = today.getFullYear() - year - Number(birthdayThisYear > today)
  return age >= 18
}
