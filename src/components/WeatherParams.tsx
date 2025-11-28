interface WeatherParamsProps {
  label: string;
  value: string | number | undefined;
  complement: string;
  unit?: string;
}
export const WeatherParams = ({label, value, complement, unit = ""}: WeatherParamsProps) => {
  return (
    <div>
      <p className="label">{label}</p>
      <strong>{value ?? complement}{unit}</strong>
    </div>
  )
}
