import logoLight from "@/assets/CT logo light mode.svg";
import logoDark from "@/assets/CrypTution Dark Mode SVG.svg";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className }: Readonly<BrandLogoProps>) {
  const { theme } = useTheme();
  const src = theme === "light" ? logoLight : logoDark;

  return (
    <img
      src={src}
      alt="CrypTution"
      className={cn("h-7 w-auto sm:h-8", className)}
      decoding="async"
    />
  );
}
