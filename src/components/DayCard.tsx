
interface DayCardProps {
  day: string;
  min: number | undefined;
  max: number | undefined;
  noise: string;
}

export const DayCard = ({ day, min, max, noise }: DayCardProps) => {
  return (
    <article className="day-card">
      <p className="label">{day}</p>
      <strong>{min}° / {max}°</strong>
      <p className="noise">{noise}</p>
    </article>
  );
};
