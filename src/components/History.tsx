import React from "react";

interface HistoryProps {
  heavyHistory: string[];
}
export const History = React.memo(({heavyHistory}: HistoryProps) => {
  return (
    <div className="history">
      {heavyHistory.map((row, index) => (
        <p key={index} className="noise">
          {row}
        </p>
      ))}
    </div>
  )
});
//export default History;