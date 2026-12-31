export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm text-gold-500" aria-label={`${value} out of 5 stars`}>
      {'★★★★★'.split('').map((s, i) => (
        <span key={i} className={i < Math.round(value) ? '' : 'text-gray-300'}>{s}</span>
      ))}
      {count !== undefined && <span className="ml-1 text-xs text-gray-500">({count})</span>}
    </span>
  )
}
