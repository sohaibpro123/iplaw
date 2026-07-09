type Props = {
  className?: string;
  variant?: "dark" | "light";
  showText?: boolean;
  size?: "sm" | "md" | "lg";
};

/**
 * Benítez Jaramillo Abogados — premium serif "BJ" monogram with
 * hairline divider and tracked ABOGADOS wordmark.
 */
export function BJLogo({ className, variant = "dark", showText = true, size = "md" }: Props) {
  const ink = variant === "dark" ? "var(--navy)" : "#ffffff";
  const h = size === "sm" ? "h-10" : size === "lg" ? "h-20" : "h-14";

  return (
    <div className={className} aria-label="Benítez Jaramillo Abogados">
      <svg
        viewBox="0 0 200 120"
        className={`${h} w-auto`}
        role="img"
        aria-hidden="true"
      >
        {/* BJ monogram */}
        <text
          x="100"
          y="70"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', 'Playfair Display', 'Times New Roman', serif"
          fontSize="82"
          fontWeight={600}
          letterSpacing="-2"
          fill={ink}
          style={{ fontStyle: "normal" }}
        >
          BJ
        </text>

        {showText && (
          <>
            {/* Divider */}
            <line
              x1="55"
              y1="86"
              x2="145"
              y2="86"
              stroke={ink}
              strokeWidth="1"
              opacity="0.85"
            />
            {/* Wordmark */}
            <text
              x="100"
              y="106"
              textAnchor="middle"
              fontFamily="'Cormorant Garamond', 'Playfair Display', Georgia, serif"
              fontSize="14"
              fontWeight={400}
              letterSpacing="7"
              fill={ink}
            >
              ABOGADOS
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
