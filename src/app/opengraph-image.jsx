import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const alt = "Kawser Ahamad, Full-Stack Developer";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a1018",
          color: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 100,
          fontSize: 100,
          fontWeight: 700,
        }}
      >
        <div style={{ color: "#48e2c1", fontSize: 72, marginBottom: 40 }}>
          &lt;/&gt;
        </div>
        Kawser Ahamad
        <div style={{ color: "#48e2c1", fontSize: 54, marginTop: 15 }}>
          Full-Stack Developer
        </div>
      </div>
    ),
    size,
  );
}
