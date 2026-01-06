export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`
}

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}
