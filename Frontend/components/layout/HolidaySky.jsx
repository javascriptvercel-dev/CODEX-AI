const SNOWFLAKE_COUNT = 32;

export default function HolidaySky() {
  return (
    <div className="holiday-sky" aria-hidden="true">
      {Array.from({ length: SNOWFLAKE_COUNT }, (_, index) => {
        const duration = 10 + ((index * 7) % 12);
        return (
          <span
            key={`snow-${index}`}
            className="holiday-snowflake"
            style={{
              "--snow-x": `${(index * 37 + 5) % 100}%`,
              "--snow-size": `${12 + ((index * 5) % 10)}px`,
              "--snow-duration": `${duration}s`,
              "--snow-delay": `${-((index * 3) % duration)}s`,
              "--snow-opacity": `${0.3 + ((index * 11) % 40) / 100}`,
              "--snow-drift": `${((index * 29) % 90) - 45}px`,
              "--snow-spin": `${((index * 43) % 240) - 120}deg`,
            }}
          >
            ❄
          </span>
        );
      })}
    </div>
  );
}
