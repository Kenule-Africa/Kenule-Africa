import Image from "next/image";

/**
 * The official DeyPay wordmark. public/assets/deypay/deypay-logo.png is the original
 * public/assets/depay.png with its white background made transparent (colour-to-alpha, so
 * colours and proportions are unchanged) and cropped to the wordmark. Set the width with className.
 */
export default function DeyPayLogo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/assets/deypay/deypay-logo.png"
      alt="DeyPay"
      width={951}
      height={159}
      priority={priority}
      sizes="240px"
      className={`block h-auto ${className}`}
    />
  );
}
