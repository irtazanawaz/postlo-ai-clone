import Image from "next/image";

interface ThemeLogoProps {
  width: number;
  height: number;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  alt?: string;
}

export default function ThemeLogo({
  width,
  height,
  className,
  style,
  priority,
  alt = "Postlo",
}: ThemeLogoProps) {
  return (
    <>
      <Image
        src="/images/Logo.png"
        alt={alt}
        width={width}
        height={height}
        className={`logo-dark-only ${className ?? ""}`}
        style={style}
        priority={priority}
      />
      <Image
        src="/images/light-logo.png"
        alt={alt}
        width={width}
        height={height}
        className={`logo-light-only ${className ?? ""}`}
        style={style}
        priority={priority}
      />
    </>
  );
}
