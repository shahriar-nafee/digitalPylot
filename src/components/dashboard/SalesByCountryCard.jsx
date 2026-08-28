import { useMemo, useState } from "react";
import { geoEqualEarth, geoCentroid } from "d3-geo";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import worldTopoJson from "world-atlas/countries-110m.json";
import { ChevronDown, ChevronUp, TrendingUp } from "lucide-react";
import { Panel, PanelHeader } from "@/components/ui/panel";

// ComposableMap renders into this fixed coordinate space (it then scales
// responsively via CSS). We reuse the *same* projection instance to compute
// each clicked country's centroid in pixel space, so the tooltip lines up
// with the map regardless of the rendered (CSS) size.
const MAP_WIDTH = 800;
const MAP_HEIGHT = 480;
const projection = geoEqualEarth()
  .scale(125)
  .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);

/**
 * Interactive "Sales by Countries" world map.
 *
 * Only countries present in `countries` are clickable/highlighted (navy).
 * Every other country renders as inert gray. Clicking an active country
 * turns it orange and shows a tooltip with its name + sales.
 *
 * @param {Array<{ id: string, name: string, sales: number }>} countries
 *   `id` must be the country's ISO 3166-1 numeric code as a string
 *   (e.g. "840" = United States, "076" = Brazil). This is the id format
 *   used by the world-atlas topojson this component renders.
 * @param {string} period - label shown in the period dropdown button
 * @param {number} [weeklyChangePercent] - optional footer stat
 * @param {string} [defaultSelectedId] - ISO numeric id to pre-select
 * @param {(country: object) => void} [onCountrySelect] - fires on click
 */
export default function SalesByCountryCard({
  countries = [],
  period = "This Week",
  weeklyChangePercent,
  defaultSelectedId,
  onCountrySelect,
}) {
  const activeById = useMemo(() => {
    const map = new Map();
    countries.forEach((country) => map.set(String(country.id), country));
    return map;
  }, [countries]);

  const [selectedId, setSelectedId] = useState(
    defaultSelectedId ? String(defaultSelectedId) : null,
  );
  const [tooltipPos, setTooltipPos] = useState(null);

  const selectedCountry = selectedId ? activeById.get(selectedId) : null;

  function handleCountryClick(geo) {
    const id = String(geo.id);
    const country = activeById.get(id);
    if (!country) return; // gray/inactive countries are not clickable

    const [x, y] = projection(geoCentroid(geo));
    setSelectedId(id);
    setTooltipPos({
      xPct: (x / MAP_WIDTH) * 100,
      yPct: (y / MAP_HEIGHT) * 100,
    });
    onCountrySelect?.(country);
  }

  return (
    <Panel className="flex flex-col divide-y-0">
      <PanelHeader
        title="Sales by Countries"
        action={
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border-subtle px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-app-bg"
          >
            {period}
            <ChevronDown className="h-4 w-4 text-text-muted" />
          </button>
        }
      />

      <div className="relative w-full">
        <ComposableMap
          projection={projection}
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          style={{ width: "100%", height: "auto" }}
        >
          <Geographies geography={worldTopoJson}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const id = String(geo.id);
                const isActive = activeById.has(id);
                const isSelected = id === selectedId;

                const fill = isSelected
                  ? "#F4801E"
                  : isActive
                    ? "#0F2C4C"
                    : "#E5E7EB";
                const hoverFill = isSelected
                  ? "#F4801E"
                  : isActive
                    ? "#163B63"
                    : "#E5E7EB";

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => handleCountryClick(geo)}
                    style={{
                      default: {
                        fill,
                        stroke: "#ffffff",
                        strokeWidth: 0.5,
                        outline: "none",
                        cursor: isActive ? "pointer" : "default",
                      },
                      hover: {
                        fill: hoverFill,
                        stroke: "#ffffff",
                        strokeWidth: 0.5,
                        outline: "none",
                        cursor: isActive ? "pointer" : "default",
                      },
                      pressed: {
                        fill: "#F4801E",
                        outline: "none",
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>

        {selectedCountry && tooltipPos && (
          <div
            className="pointer-events-none absolute z-10 text-center"
            style={{
              left: `${tooltipPos.xPct}%`,
              top: `${tooltipPos.yPct}%`,
              transform: "translate(-50%, calc(-100% - 10px))",
            }}
          >
            <span
              className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-brand-orange"
              aria-hidden="true"
            />
            <p className="whitespace-nowrap text-xs font-semibold rounded-t-lg text-white bg-brand-orange px-8 py-2">
              {selectedCountry.name}
            </p>
            <p className="whitespace-nowrap text-sm font-bold rounded-b-lg bg-white px-8 py-2">
              {selectedCountry.sales.toLocaleString()} Sales
            </p>
          </div>
        )}
      </div>

      {typeof weeklyChangePercent === "number" && (
        <div className="mt-4 flex justify-center gap-1.5 text-sm text-text-secondary">
          <span className="flex items-center gap-1 font-semibold text-success">
            <ChevronUp className="h-6" />
            {weeklyChangePercent}%
          </span>
          increase compare to last week
        </div>
      )}
    </Panel>
  );
}
