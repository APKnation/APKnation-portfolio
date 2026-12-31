// Build a wa.me link from a phone number; local numbers (0XXXXXXXXX) get +255.
export const whatsappLink = (number) => {
  const digits = String(number || '').replace(/\D/g, '').replace(/^0(?=\d{9}$)/, '255')
  return digits ? `https://wa.me/${digits}` : ''
}
