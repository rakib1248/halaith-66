"use client";

/* eslint-disable @next/next/no-img-element -- QR PNG is generated locally from the verification URL. */
import { useEffect, useState } from "react";
import { certificateQrDataUrl } from "@/lib/certificate-qr";

export function VerificationQr({ token }: { token: string }) {
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    let active = true;
    certificateQrDataUrl(`${window.location.origin}/verify/${token}`)
      .then(value => { if (active) setSrc(value); });
    return () => { active = false; };
  }, [token]);
  return src ? <div className="verification-qr" dir="ltr"><img src={src} width={960} height={960} alt="Certificate verification QR code"/></div> : null;
}
