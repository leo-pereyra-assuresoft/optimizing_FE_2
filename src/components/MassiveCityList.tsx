import { useMemo } from "react";
import { HEAVY_COLOR_MIX } from "../constants/heavy-color-mix";
import { fakeServiceWorkerCache } from "../constants/fake-service-worker-cache";
import React from "react";

interface MassiveCityListProps {
  query: string;
}
const MassiveCityList = React.memo(({query}: MassiveCityListProps) => {
  const massiveCityList = useMemo(() => Array.from({ length: 200 }, (_, index) => ({
      name: `${query}-sombra-${index}`,
      index,
      weight: HEAVY_COLOR_MIX[index % HEAVY_COLOR_MIX.length],
    })), [query]);
  return (
    <div className="virtual-list">
      {massiveCityList.map((city) => (
        <div key={`${city.name}-${city.index}`} className="virtual-row">
          <span>{city.name}</span>
          <span>{city.weight.toFixed(2)}</span>
          {/* <span>{Math.random() * pulse}</span> */}
          <span className="noise">
            {fakeServiceWorkerCache[city.index % fakeServiceWorkerCache.length]}
          </span>
        </div>
      ))}
    </div>
  )
});
export default MassiveCityList;