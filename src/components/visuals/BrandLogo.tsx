import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = "", onClick }) => {
  return (
    <Link
      href="#home"
      className={`brand ${className}`}
      onClick={onClick}
      aria-label="AXY Technologies home"
    >
      <span className="brand-emblem-ring">
        <Image
          src="/brand/axy-logo-mark.jpg"
          alt="AXY Technologies mark"
          width={38}
          height={38}
          className="brand-emblem-img"
          priority
        />
      </span>
      <span className="brand-name">
        AXY
        <small>TECHNOLOGIES</small>
      </span>
    </Link>
  );
};
