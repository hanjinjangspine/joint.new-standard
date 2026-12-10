import { sectionBackground } from "@/lib/section-backgrounds";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, ExternalLink, MapPin } from "lucide-react";
import { doctorProfile } from "@/lib/data";

const heroBadges = [
  "어깨 관절경",
  "무릎 관절경",
  "어깨 통증",
  "무릎 통증",
  "인공관절",
  "골절·외상",
  "재활 연계"
];

const heroActions = [
  {
    label: "온라인 상담하기",
    href: "https://new-standard.co.kr/bbs/board.php?bo_table=counsel",
    icon: CalendarCheck,
    primary: true
  },
  {
    label: "오시는 길·진료시간",
    href: "https://new-standard.co.kr/sub/r10/s1040.php",
    icon: MapPin
  },
  {
    label: "본원 홈페이지",
    href: "https://new-standard.co.kr",
    icon: ExternalLink
  }
];

export default function HeroSection() {
  return (
    <section {...sectionBackground("/home/hero")} className="nsh-responsive-hero bg-[linear-gradient(135deg,#F8FAFB_0%,#EEF4F7_50%,#FFFFFF_100%)] px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
      <div className="nsh-responsive-hero__grid mx-auto grid items-center">
        <div className="nsh-responsive-hero__copy max-w-3xl">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-700">
            New Standard Hospital · Joint Center
          </p>
          <h1 className="max-w-3xl break-keep text-3xl font-extrabold leading-[1.16] tracking-[-0.01em] text-ink sm:text-4xl lg:text-[44px] xl:text-5xl 2xl:text-[56px]">
            용인 정형외과, 무릎·어깨 통증의 원인부터 치료와 회복까지
          </h1>
          <p className="mt-5 max-w-2xl break-keep text-base font-semibold leading-8 text-brand-800 sm:text-lg lg:text-xl lg:leading-9">
            용인·처인구에서 관절 진료가 필요할 때, 어디가 아픈지와 일상에서 어떤 동작이 어려워졌는지 살핍니다.
          </p>
          <p className="mt-4 max-w-2xl break-keep text-base leading-8 text-muted sm:text-lg">
            무릎·어깨·족부·발목·손목의 증상과 진찰 소견, 필요한 영상검사 결과를 종합해
            비수술 치료를 지속할지, 수술을 검토할지 설명하고 치료 후 회복 계획을 짚습니다.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            {heroActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={action.href}
                  aria-label={`${action.label} 새 창으로 이동`}
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-3 py-3 text-sm font-extrabold transition focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 sm:px-5 sm:text-base ${
                    action.primary
                      ? "col-span-2 bg-brand-800 text-white hover:bg-brand-900 sm:col-span-1"
                      : "border border-brand-200 bg-white text-brand-800 hover:bg-brand-50"
                  }`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon aria-hidden="true" size={19} />
                  {action.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="nsh-responsive-hero__media-column relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="mx-auto w-full max-w-[420px] rounded-[26px] border border-brand-100 bg-white p-4 shadow-card sm:p-5">
            <div className="relative overflow-hidden rounded-2xl bg-brand-50">
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white to-transparent" />
              <Image
                src={doctorProfile.imageSrc}
                alt={doctorProfile.imageAlt}
                width={680}
                height={880}
                priority
                className="relative mx-auto h-auto max-h-[400px] w-full object-contain object-top"
              />
            </div>
            <div className="mt-3">
              <p className="text-lg font-extrabold text-ink sm:text-xl">{doctorProfile.name}</p>
              <p className="mt-1 text-sm font-bold text-brand-700 sm:text-base">{doctorProfile.title}</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="whitespace-nowrap rounded-full border border-brand-100 bg-brand-50 px-3 py-2 text-center text-xs font-extrabold text-brand-800 sm:text-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
