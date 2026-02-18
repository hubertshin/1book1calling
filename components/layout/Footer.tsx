import Link from "next/link";

const serviceLinks = [
  { href: "/packages", label: "자서전 패키지" },
  { href: "/content-plan", label: "콘텐츠 구독 플랜" },
  { href: "/process", label: "제작 과정" },
  { href: "/reviews", label: "후기" },
];

const companyLinks = [
  { href: "/about", label: "소개" },
  { href: "/contact", label: "무료 상담" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-4">
              <span className="font-serif font-bold text-2xl text-cream">
                한권의 소명
              </span>
              <span className="text-sm text-gold font-light">by 한권의나</span>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              정치 출마자 전문 자서전 및 콘텐츠 제작 파트너
            </p>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="font-semibold text-cream mb-4">서비스</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 hover:text-cream text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-cream mb-4">회사</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 hover:text-cream text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-cream mb-4">문의</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="http://pf.kakao.com/_xabkWn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-cream text-sm transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.78.47 3.44 1.28 4.89L2 22l5.23-1.28C8.68 21.53 10.3 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.53 0-2.97-.38-4.22-1.05l-.3-.17-3.13.77.78-3.01-.19-.31C4.38 14.97 4 13.53 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                  카카오톡 채널로 문의하기
                </a>
              </li>
              <li>
                <a
                  href="mailto:onebookoneme@gmail.com"
                  className="text-cream/70 hover:text-cream text-sm transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  onebookoneme@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream/50 text-xs">
              &copy; 2026 한권의 소명. All rights reserved.
            </p>
            <p className="text-cream/50 text-xs text-center md:text-right max-w-md">
              본 서비스는 순수 출판·콘텐츠 제작 서비스입니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
