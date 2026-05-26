export function SkylineIllustration({ compact = false }) {
  return (
    <svg
      className={`skyline ${compact ? "skyline--compact" : ""}`}
      viewBox="0 0 360 130"
      role="img"
      aria-label="Yerevan skyline illustration"
    >
      <path
        d="M18 102c28-16 50-31 74-50 12-9 24-18 36-27 13 18 25 40 37 63 6-13 14-22 26-28 17 12 29 25 38 39 11-25 30-43 58-54 11 27 24 45 41 57"
        className="skyline__mountain"
      />
      <path
        d="M24 108h312M47 106V81l20-11 20 11v25M56 106V88h22v18M105 106V63h34v43M113 63v-9h18v9M151 106V82h22v24M181 106V71l26-17 26 17v35M191 106V82h31v24M248 106V58h24v48M260 58V43M252 43h16M289 106V73h23v33M301 73V58"
        className="skyline__city"
      />
      <path
        d="M62 70c8-5 17-5 25 0M189 54c12-7 25-7 38 0M92 108c52 7 105 7 158 0"
        className="skyline__soft"
      />
    </svg>
  );
}
