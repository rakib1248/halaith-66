"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import "./portal-footer.css";

const links = [
  { href: "/", ar: "الرئيسية", en: "Home" },
  { href: "/certificates", ar: "الشهادات الصحية", en: "Health certificates" },
  { href: "/login", ar: "تسجيل الدخول", en: "Sign in" },
] as const;

export default function PortalFooter() {
  const { locale } = useLocale();
  const arabic = locale === "ar";

  return (
    <footer className="portal-footer" dir={arabic ? "rtl" : "ltr"}>
      <div className="portal-footer-inner">
        <nav
          className="portal-footer-links"
          aria-label={arabic ? "روابط الموقع" : "Site links"}
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {arabic ? link.ar : link.en}
            </Link>
          ))}
        </nav>
        <p className="portal-footer-disclaimer">
          {arabic
            ? "خدمة خاصة مستقلة لإدارة الشهادات الصحية، غير تابعة لبلدي أو لأي جهة حكومية."
            : "Independent private health certificate service. Not affiliated with Balady or any government agency."}
        </p>
        <p className="portal-footer-copyright">
          © {new Date().getFullYear()} {arabic ? "خدمة الشهادات الخاصة" : "Private certificate service"}
        </p>
      </div>
    </footer>
  );
}
