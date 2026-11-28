import { PIXEL_BELOW, PIXEL_MARKS } from "@/app/lib/constants";

export default function Pixel({ text }: { text: string }) {
  return (
    <>
      {Array.from((text ?? "").toLocaleUpperCase()).map((char, index) => {
        const parts = Array.from(char.normalize("NFD"));
        const marks = parts.slice(1).filter((mark) => PIXEL_MARKS[mark]);
        if (marks.length === 0 || marks.length !== parts.length - 1) {
          return (
            <span key={index} className="whitespace-pre">
              {char}
            </span>
          );
        }
        return (
          <span key={index} className="inline-flex relative">
            {parts[0]}
            {marks.map((mark) => {
              const below = PIXEL_BELOW.includes(mark);
              return (
                <svg
                  key={mark}
                  aria-hidden
                  viewBox="0 0 5 2"
                  shapeRendering="crispEdges"
                  className="absolute left-1/2 -translate-x-1/2 fill-current"
                  style={{
                    width: "0.3125em",
                    height: "0.125em",
                    top: below ? undefined : "0.02em",
                    bottom: below ? "0.02em" : undefined,
                  }}
                >
                  {PIXEL_MARKS[mark].map((row, y) =>
                    row
                      .split("")
                      .map((cell, x) =>
                        cell === "1" ? (
                          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
                        ) : null,
                      ),
                  )}
                </svg>
              );
            })}
          </span>
        );
      })}
    </>
  );
}
