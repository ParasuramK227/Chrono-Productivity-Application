const StatCard = ({ icon, value, label }) => {
  return (
    <div className="bg-surface border border-border rounded-lg p-4">
      <p className="font-display text-3xl mb-1" style={{ color: 'var(--accent)' }}>{value}</p>
      <p className="font-body text-xs text-text-secondary">{label}</p>
    </div>
  )
}

export default StatCard