
interface MetricComponentProps {
  label: string;
  value: number;
}
export const MetricComponent = ({label, value}: MetricComponentProps) => {
  return (
    <div className="metric">
      <span className="label">{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
