import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(<svg width="192" height="192" viewBox="0 0 192 192"><rect width="192" height="192" fill="#0e2a47"/><path d="M24 42h22l10 78a14 14 0 0 0 14 12h74a14 14 0 0 0 14-11l10-63H52" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M74 78l6 42M104 78v42M134 78l-6 42M60 98h102" fill="none" stroke="#ff5a5f" stroke-width="9" stroke-linecap="round"/><circle cx="78" cy="156" r="11" fill="#ff5a5f"/><circle cx="140" cy="156" r="11" fill="#ff5a5f"/></svg>, { ...size });
}
