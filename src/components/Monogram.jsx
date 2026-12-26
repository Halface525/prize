const motifs = {
  halface: [38, 19, 9, "#80591b"],
  anonymous: [42, 13, 0, "#244e67"],
};

// Abstract engraved ornaments, not portraits.
export function Monogram({ id }) {
  const [rx,ry,offset,color] = motifs[id] || motifs.halface;
  return (
    <svg className="monogram" aria-hidden="true" viewBox="-52 -52 104 104" fill="none" stroke={color} strokeWidth=".65">
      {Array.from({length: 24}, (_,i) =>
        <ellipse key={i} cx={offset} rx={rx} ry={ry} transform={"rotate(" + i * (offset ? 15 : 7.5) + ")"} />
      )}
    </svg>
  );
}
