import React from "react";

/**
 * Logo brand dari /public/logo_baru.png.
 */
export default function BrandLogo({
  className = "w-10 h-10",
}: {
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo_baru.png"
      alt="Logo RJL Konveksi"
      className={`${className} object-contain shrink-0`}
    />
  );
}
