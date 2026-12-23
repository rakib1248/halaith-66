"use client";

import { useLocale } from "@/components/locale-provider";
import "./portal-footer.css";

const links = [
  { href: "https://www.vision2030.gov.sa/en", ar: "الرئيسية", en: "Home" },
  { href: "https://balady.gov.sa/en", ar: "منصة بلدي", en: "Balady platform" },
  { href: "https://momah.gov.sa/en", ar: "وزارة البلديات والإسكان", en: "Ministry of Municipalities and Housing" },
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
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {arabic ? link.ar : link.en}
            </a>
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
