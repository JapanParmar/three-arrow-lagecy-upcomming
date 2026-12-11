/**
 * ============================================================================
 * THREE ARROWS LEGACY — MANUAL SITE CONFIGURATION
 * ============================================================================
 * Update the 3 values below (Demat Account Link, Phone Number, and Address)
 * directly here or via environment variables before deploying/hosting.
 */

export const siteConfig = {
  brandName: "Three Arrows Legacy",
  tagline: "Three Directions. One Vision.",
  subTagline: "Building Wealth. Creating Legacy.",
  statusText: "Main website is under development",

  /**
   * 1. OPEN DEMAT ACCOUNT LINK
   * Replace this URL with your official Demat account opening link.
   */
  dematAccountUrl:
    process.env.NEXT_PUBLIC_DEMAT_ACCOUNT_URL ||
    "https://your-demat-account-link.com",

  /**
   * 2. OFFICE ADDRESS (Single Address)
   * Replace with your registered office address.
   */
  address:
    process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
    "Update Office Address, City, State - PIN Code",

  /**
   * 3. PHONE NUMBER (Single Phone Number)
   * Replace with your primary contact phone number.
   */
  phone:
    process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 00000 00000",
};

export function getPhoneHref(phone: string): string {
  const digits = phone.replace(/[^+\d]/g, "");
  return digits ? `tel:${digits}` : "#";
}
