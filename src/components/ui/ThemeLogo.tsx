import Image from "next/image";

interface ThemeLogoProps {
  height: number;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  alt?: string;
}

export default function ThemeLogo({
  height,
  className,
  style,
  priority,
  alt = "Postlo",
}: ThemeLogoProps) {
  const imgStyle: React.CSSProperties = { width: "auto", height, ...style };

  return (
    <>
      <Image
        src="/images/Logo.png"
        alt={alt}
        width={0}
        height={0}
        sizes="200px"
        className={`logo-dark-only ${className ?? ""}`}
        style={imgStyle}
        priority={priority}
      />
      <Image
        src="/images/light-logo.png"
        alt={alt}
        width={0}
        height={0}
        sizes="200px"
        className={`logo-light-only ${className ?? ""}`}
        style={imgStyle}
        priority={priority}
      />
    </>
  );
}
