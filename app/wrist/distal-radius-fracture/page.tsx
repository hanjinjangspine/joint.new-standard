import PageBackground from "@/components/PageBackground";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bone,
  ClipboardCheck,
  Download,
  FileSearch,
  Hand,
  ShieldCheck,
  Stethoscope
} from "lucide-react";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import PatientGuideIllustrationGallery from "@/components/PatientGuideIllustrationGallery";
import PatientGuideSection from "@/components/PatientGuideSection";
import SectionTitle from "@/components/SectionTitle";
import SEOJsonLd from "@/components/SEOJsonLd";
import { hospitalInfo, SITE_URL } from "@/lib/data";
import { getPatientGuideIllustrations } from "@/lib/patient-guide-illustrations";
import { createMetadata } from "@/lib/seo";

const pagePath = "/wrist/distal-radius-fracture";
const pageTitle = "원위 요골 골절과 콜레스 골절: 금속판 고정술(ORIF) 치료와 회복 안내";
const pageDescription =
  "원위 요골 골절과 콜레스 골절의 차이, 비수술 치료와 금속판 고정술(ORIF)을 고려하는 기준, 수술 과정과 회복·주의 신호를 안내합니다.";
const reviewedAt = "2026-08-03";
const distalRadiusVideo = {
  name: "원위 요골 골절과 수장측 금속판 고정술 3D 교육 영상",
  description:
    "원위 요골 골절의 전위, 골편 정렬, 수장측 금속판 위치와 최종 고정을 설명하는 AI 기반 3D 교육 영상입니다.",
  poster: "/patient-guides/animations/distal-radius-fracture/poster.webp",
  mp4: "/patient-guides/animations/distal-radius-fracture/animation.mp4",
  webm: "/patient-guides/animations/distal-radius-fracture/animation.webm",
  captions: "/patient-guides/animations/distal-radius-fracture/captions-ko.vtt",
  duration: "PT15.5S",
  transcript: [
    "원위 요골 골절은 손목 가까운 요골이 부러진 손상입니다.",
    "어긋난 골편을 맞추어 손목 정렬과 관절면을 회복합니다.",
    "수장측 금속판 고정술을 선택한 경우 어긋난 골편을 정렬하고 금속판을 위치시킵니다.",
    "금속판과 나사는 뼈가 붙는 동안 정렬을 유지하도록 돕습니다."
  ]
};
const pamphletHref = "/patient-guides/pdfs/distal-radius-fracture-orif-guide-v4.5.pdf";
const distalRadiusIllustrations = getPatientGuideIllustrations("distal-radius-fracture");
const distalRadiusHeroIllustration = distalRadiusIllustrations.find(
  (illustration) => illustration.placement === "overview"
)!;
const distalRadiusClinicalIllustrations = distalRadiusIllustrations.filter(
  (illustration) =>
    illustration.placement !== "procedure" &&
    illustration.src !== distalRadiusHeroIllustration.src
);
const distalRadiusProcedureIllustrations = distalRadiusIllustrations.filter(
  (illustration) => illustration.placement === "procedure"
);

const checkItems = [
  {
    title: "X-ray",
    body: "골절 위치, 손목 정렬, 전위 여부, 관절면 침범 가능성을 먼저 확인합니다.",
    icon: FileSearch
  },
  {
    title: "필요 시 CT",
    body: "X-ray만으로 골편 위치나 관절면 상태가 충분히 보이지 않을 때 CT를 고려할 수 있습니다.",
    icon: ClipboardCheck
  },
  {
    title: "관절면과 전위",
    body: "관절면이 유지되는지, 시간이 지나며 전위가 진행되는지 추적 X-ray로 확인합니다.",
    icon: Bone
  },
  {
    title: "신경·힘줄 상태",
    body: "통증, 감각, 손가락 움직임과 함께 힘줄 자극 가능성이 있는 골편을 살펴봅니다.",
    icon: Hand
  }
];

const conservativeItems = [
  "골절 전위가 크지 않은 경우",
  "관절면 정렬이 유지되는 경우",
  "추적 X-ray에서 전위 진행이 확인되지 않는 경우",
  "통증, 감각, 손가락 운동 상태가 안정적인 경우",
  "부목이나 석고 고정 후 정렬 유지 가능성이 있다고 판단되는 경우"
];

const surgeryItems = [
  "추적 관찰 중 전위가 진행되는 경우",
  "관절면 붕괴 또는 불안정성이 의심되는 경우",
  "정복 후에도 손목 정렬 유지가 어려운 경우",
  "개방성 골절 또는 신경·혈액순환 문제가 동반된 경우",
  "나이 자체보다 활동 수준, 골질, 동반 손상과 치료 목표를 종합했을 때 고정이 필요하다고 판단되는 경우"
];

const followUpItems = [
  "초기 X-ray 추적 시기와 부목·석고 고정 기간은 골절 형태와 정렬 유지 여부에 따라 달라집니다.",
  "뼈가 붙는 데에는 대체로 6~8주가 걸리지만, 무거운 작업이나 운동 복귀는 약 3개월 이상 걸릴 수 있습니다.",
  "통증과 뻣뻣함은 6~12개월 이상 서서히 좋아질 수 있어 개인별 운동·재활 지시를 따라야 합니다.",
  "수술 후에는 골유합, 금속 자극, 손목 강직과 힘줄 자극 여부를 장기적으로 확인합니다."
];

const faqItems = [
  {
    question: "손목 골절은 무조건 수술해야 하나요?",
    answer:
      "무조건 수술하는 것은 아닙니다. 전위가 크지 않고 관절면 정렬이 유지되며 추적 X-ray에서 정렬이 안정적이면 보존치료를 고려할 수 있습니다. 다만 전위 진행, 관절면 붕괴, 정렬 유지 어려움이 있으면 수술적 고정을 상담할 수 있습니다."
  },
  {
    question: "X-ray만으로 충분한가요?",
    answer:
      "많은 손목 골절은 X-ray로 기본 판단을 시작합니다. 다만 관절면 침범, 작은 골편, 손목 뒤쪽 골편, 정렬 상태가 불명확하면 CT를 추가로 고려할 수 있습니다."
  },
  {
    question: "손목 골절 후 CT가 필요한 경우는 언제인가요?",
    answer:
      "X-ray에서 골절선이 애매하거나 관절면 침범이 의심될 때, 전위 정도를 더 정확히 봐야 할 때, 힘줄을 자극할 수 있는 골편 위치를 확인해야 할 때 CT가 도움이 될 수 있습니다."
  },
  {
    question: "깁스 중 손가락은 움직여도 되나요?",
    answer:
      "의료진이 제한하지 않은 범위에서는 손가락을 부드럽게 움직여 부종과 강직을 줄이는 데 도움이 될 수 있습니다. 다만 통증이 심해지거나 감각 저하, 손가락 색 변화, 심한 붓기가 있으면 진료실에 알려야 합니다."
  },
  {
    question: "수술 후 금속판은 꼭 제거해야 하나요?",
    answer:
      "모든 환자에게 같은 기준으로 제거하지는 않습니다. 골유합 상태, 금속 자극 증상, 힘줄 자극 가능성, 환자의 활동성 등을 함께 확인해 제거 여부와 시기를 상담합니다."
  }
];

export const metadata: Metadata = createMetadata({
  title: "원위 요골 골절·콜레스 골절 | ORIF | 새기준병원 관절센터",
  description: pageDescription,
  path: pagePath,
  keywords: [
    "손목 골절",
    "손목 골절 수술",
    "손목 깁스",
    "손목 골절 CT",
    "요골 원위부 골절",
    "손목 골절 부목",
    "손목 골절 금속판",
    "콜레스 골절",
    "원위 요골 골절 ORIF"
  ]
});

function pageJsonLd() {
  const url = new URL(pagePath, SITE_URL).toString();
  const imageObjects = distalRadiusIllustrations.map((illustration) => ({
    "@type": "ImageObject",
    contentUrl: new URL(illustration.src, SITE_URL).toString(),
    caption: illustration.caption,
    description: illustration.alt,
    encodingFormat: "image/png",
    width: illustration.width,
    height: illustration.height,
    representativeOfPage: illustration.placement === "overview"
  }));
  const videoObject = {
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: distalRadiusVideo.name,
    description: distalRadiusVideo.description,
    thumbnailUrl: new URL(distalRadiusVideo.poster, SITE_URL).toString(),
    contentUrl: new URL(distalRadiusVideo.mp4, SITE_URL).toString(),
    uploadDate: reviewedAt,
    duration: distalRadiusVideo.duration,
    inLanguage: "ko-KR",
    transcript: distalRadiusVideo.transcript.join(" ")
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        name: pageTitle,
        description: pageDescription,
        url,
        inLanguage: "ko-KR",
        isPartOf: { "@id": `${SITE_URL}#website` },
        about: ["손목 골절", "원위 요골 골절", "콜레스 골절", "보존치료", "금속판 고정술", "ORIF"],
        lastReviewed: reviewedAt,
        image: imageObjects,
        associatedMedia: [...imageObjects, videoObject],
        publisher: {
          "@id": "https://new-standard.co.kr/#hospital",
          "@type": "MedicalOrganization",
          name: hospitalInfo.hospitalName,
          url: hospitalInfo.officialWebsiteUrl
        }
      },
      videoObject,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "새기준병원 관절센터",
            item: SITE_URL
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "손·손목",
            item: new URL("/hand-wrist-elbow", SITE_URL).toString()
          },
          {
            "@type": "ListItem",
            position: 3,
            name: pageTitle,
            item: url
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer
          }
        }))
      }
    ]
  };
}

export default function DistalRadiusFracturePage() {
  return (
    <PageBackground artwork="/wrist/distal-radius-fracture">
      <SEOJsonLd data={pageJsonLd()} />
      <PageHero
        background="/wrist/distal-radius-fracture"
        eyebrow="손목 골절"
        title={pageTitle}
        description={pageDescription}
        breadcrumb={[
          { label: "관절칼럼", href: "/column" },
          { label: "손·손목 골절" }
        ]}
        highlights={["X-ray", "CT", "부목·석고", "수술 판단"]}
        image={{
          src: distalRadiusHeroIllustration.src,
          alt: distalRadiusHeroIllustration.alt,
          width: distalRadiusHeroIllustration.width,
          height: distalRadiusHeroIllustration.height
        }}
      />

      <main>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <SectionTitle
                eyebrow="환자 질문"
                title="넘어진 뒤 손목이 붓고 아프다면, 먼저 골절 정렬을 확인합니다"
                description="손목을 짚고 넘어진 뒤 붓고 아프고, X-ray에서 손목 골절이 보이면 많은 분들이 깁스만 해도 되는지, 수술이 필요한지 고민합니다."
              />
              <div className="mt-6 grid gap-4 text-lg leading-8 text-muted">
                <p>
                  요골 원위부 골절은 손목 가까운 쪽의 요골이 부러지는 손상입니다. 같은 손목 골절이라도
                  골절선의 위치, 전위 정도, 관절면 침범 여부, 손목 정렬, 동반 손상에 따라 치료 방향이
                  달라질 수 있습니다.
                </p>
                <p>
                  새기준병원 관절센터는 진찰 소견, 영상검사, 손목 정렬, 통증 양상, 신경·힘줄 상태를 함께
                  확인해 치료 방향을 상담합니다. 실제 치료는 환자 상태와 검사 결과에 따라 달라질 수 있습니다.
                </p>
              </div>
            </div>

            <aside className="rounded-lg border border-dashed border-brand-200 bg-brand-50 p-6">
              <p className="text-sm font-extrabold uppercase text-brand-700">영상검사 확인</p>
              <h2 className="mt-3 text-2xl font-bold leading-8 text-ink">영상검사는 진료실에서 함께 확인합니다</h2>
              <p className="mt-4 text-base leading-7 text-muted">
                진료 시에는 실제 X-ray와 CT 소견을 확인해 골절의 위치, 전위, 관절면 침범 여부를 함께 판단합니다.
                이 페이지에는 환자 식별 가능성이 있는 영상 자료를 게시하지 않습니다.
              </p>
            </aside>
          </div>
        </section>

        <section id="fracture-pattern" className="scroll-mt-24 bg-calm px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="골절 형태"
              title="콜레스 골절은 요골 원위부 골절의 한 유형입니다"
              description="콜레스 골절은 손목 가까운 요골 골절편이 손등 쪽으로 기울거나 이동한 대표적인 형태입니다. 모든 요골 원위부 골절을 콜레스 골절이라고 부르지는 않으며, 안정형·분쇄형·관절면 침범 여부에 따라 치료 판단이 달라집니다."
            />
            <div className="mt-8">
              <PatientGuideIllustrationGallery
                illustrations={distalRadiusClinicalIllustrations}
                showDisclosure
              />
            </div>
          </div>
        </section>

        <PatientGuideSection
          guideIds={["15"]}
          title="골절 치료 판단과 회복 과정을 확인하세요"
          description="어긋난 골절을 맞추고 고정하는 치료를 고려하는 기준, 치료 과정, 회복과 주의 신호를 확인할 수 있습니다."
          tone="white"
        />

        <section className="bg-calm px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="진료에서 확인할 내용"
              title="손목 골절에서 확인하는 항목"
              description="골절이 보였다는 사실만으로 치료 방향이 정해지지는 않습니다. 정렬과 안정성, 관절면, 동반 손상을 함께 확인합니다."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {checkItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="rounded-lg border border-line bg-white p-6 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                      <Icon aria-hidden="true" size={22} />
                    </div>
                    <h2 className="mt-5 text-xl font-bold text-ink">{item.title}</h2>
                    <p className="mt-3 text-base leading-7 text-muted">{item.body}</p>
                  </article>
                );
              })}
            </div>
            <div className="mt-8 rounded-lg border border-line bg-white p-6">
              <h2 className="text-2xl font-bold text-ink">함께 보는 세부 항목</h2>
              <ul className="mt-5 grid gap-3 text-base leading-7 text-muted md:grid-cols-2">
                {[
                  "관절면 침범 여부",
                  "전위 여부와 전위 진행 가능성",
                  "손목 정렬과 요골 길이 변화",
                  "척골 경상돌기 동반 손상",
                  "손목 뒤쪽 골편 위치",
                  "힘줄 자극 가능성이 있는 골편"
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <ShieldCheck aria-hidden="true" className="mt-1 shrink-0 text-brand-700" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="치료 결정 안내"
              title="깁스 치료와 수술적 고정은 어떤 기준으로 나눌까요?"
              description="보존치료와 수술적 고정은 한 가지 기준만으로 결정하지 않고, 영상검사와 진찰 소견, 추적 관찰 결과를 함께 확인해 상담합니다."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <article className="rounded-lg border border-line bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <Activity aria-hidden="true" className="text-brand-700" size={24} />
                  <h2 className="text-2xl font-bold text-ink">보존치료를 고려할 수 있는 경우</h2>
                </div>
                <ul className="mt-6 grid gap-3 text-base leading-7 text-muted">
                  {conservativeItems.map((item) => (
                    <li key={item} className="flex gap-3">
                      <ArrowRight aria-hidden="true" className="mt-1 shrink-0 text-brand-700" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-lg border border-line bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <Stethoscope aria-hidden="true" className="text-brand-700" size={24} />
                  <h2 className="text-2xl font-bold text-ink">수술적 고정을 고려할 수 있는 경우</h2>
                </div>
                <ul className="mt-6 grid gap-3 text-base leading-7 text-muted">
                  {surgeryItems.map((item) => (
                    <li key={item} className="flex gap-3">
                      <ArrowRight aria-hidden="true" className="mt-1 shrink-0 text-brand-700" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            <p className="mt-6 rounded-lg bg-brand-50 p-5 text-base leading-7 text-muted">
              AAOS/ASSH 지침은 비고령 연구군에서 정복 후 요골 단축 3mm 초과, 손등 쪽 경사 10° 초과 또는
              관절면 전위·단차 2mm 초과를 수술 고려 근거로 제시합니다. 그러나 이 숫자만으로 자동 결정하지
              않으며, 연령은 기능 요구도의 대리 지표일 뿐입니다. 실제 활동 수준, 건강 상태와 치료 목표를
              함께 확인해 비수술 치료와 수술을 상담합니다. 연구에서 주로 65세 이상으로 정의한 고령군에서는
              수술이 비수술보다 장기 환자보고 결과를 개선하지 않았으나, 연령만으로 결정하지 않고 실제 기능
              요구도를 함께 평가합니다.
            </p>
            <div className="mt-10 rounded-2xl border border-line bg-surface-recovery p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold leading-8 text-ink">수장측 금속판 고정술을 선택한 경우</h2>
              <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                ORIF는 관혈적 정복 및 내고정술을 뜻합니다. 절개를 통해 골절 부위를 확인하고 어긋난 골편과
                관절면 정렬을 맞춘 뒤 손바닥 쪽 금속판과 나사로 고정해, 뼈가 붙는 동안 위치를 유지하도록
                돕습니다. 금속판이 골절을 즉시 치유하는 것은 아니며 실제 정복·고정 방법은 골절 형태, 골질,
                동반 손상과 수술 중 소견에 따라 달라집니다.
              </p>
              <div className="mt-8 border-t border-line pt-8">
                <PatientGuideIllustrationGallery illustrations={distalRadiusProcedureIllustrations} />
              </div>
            </div>

            <article className="mt-10 rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-8">
              <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-brand-600">3D 설명 영상</p>
              <h2 className="mt-3 text-2xl font-extrabold leading-8 text-ink">{distalRadiusVideo.name}</h2>
              <p className="mt-3 max-w-4xl text-base leading-7 text-muted">{distalRadiusVideo.description}</p>
              <video
                className="mt-6 aspect-video w-full rounded-2xl border border-line bg-calm object-contain"
                controls
                playsInline
                preload="metadata"
                poster={distalRadiusVideo.poster}
              >
                <source src={distalRadiusVideo.webm} type="video/webm" />
                <source src={distalRadiusVideo.mp4} type="video/mp4" />
                <track kind="captions" src={distalRadiusVideo.captions} srcLang="ko" label="한국어" default />
                브라우저가 영상을 지원하지 않습니다.
              </video>
              <p className="mt-3 text-sm leading-6 text-muted">
                본 3D 영상은 일반적인 치료 과정을 설명하기 위한 AI 기반 교육용 시각화이며 실제 환자 영상이나
                실제 수술 장면이 아닙니다. 실제 골절 모양과 수술 방법은 환자마다 다르며 영상은 자동재생되지 않습니다.
              </p>
              <details className="mt-5 rounded-xl border border-line bg-calm p-5">
                <summary className="cursor-pointer font-extrabold text-brand-800">영상 내용 글로 보기</summary>
                <ol className="mt-4 grid gap-2 pl-5 text-base leading-7 text-muted">
                  {distalRadiusVideo.transcript.map((line) => (
                    <li key={line} className="list-decimal">{line}</li>
                  ))}
                </ol>
              </details>
              <a
                href={pamphletHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-800 px-5 py-3 font-extrabold text-white transition hover:bg-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              >
                인쇄용 31번 팜플렛 PDF 열기
                <Download aria-hidden="true" size={18} />
              </a>
            </article>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold leading-8 text-ink">치료 전에 확인할 위험과 한계</h2>
              <ul className="mt-5 grid gap-3 text-base leading-7 text-muted">
                {[
                  "감염, 출혈, 신경 또는 혈관 손상",
                  "정중신경 압박이나 수근관 증상",
                  "힘줄 자극·손상 또는 금속판 불편",
                  "손목 강직과 지속되는 통증",
                  "부정유합·불유합 또는 외상 후 관절염",
                  "고정물 제거를 포함한 추가 치료 가능성"
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <ShieldCheck aria-hidden="true" className="mt-1 shrink-0 text-amber-700" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-2xl border border-brand-100 bg-surface-info p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold leading-8 text-ink">넘어져 생긴 골절이라면 뼈 건강도 살펴봅니다</h2>
              <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                비교적 가벼운 낙상으로 손목이 골절됐다면 골다공증과 추가 골절 위험 평가가 필요할 수 있습니다.
                연령, 골절 양상, 과거 골절과 복용 약을 확인하고 필요한 경우 골밀도 검사와 예방 치료를 상담합니다.
              </p>
            </article>
            <article className="rounded-2xl border border-red-200 bg-red-50 p-6 sm:p-8 lg:col-span-2">
              <h2 className="text-2xl font-extrabold leading-8 text-ink">예정된 진료일까지 기다리지 말아야 할 신호</h2>
              <ul className="mt-5 grid gap-3 text-base leading-7 text-muted md:grid-cols-2">
                {[
                  "진통제를 복용해도 조절되지 않거나 빠르게 심해지는 통증",
                  "갑자기 심해지는 붓기 또는 부목·석고가 지나치게 조이거나 헐거워진 느낌",
                  "새로 생기거나 악화되는 손가락 저림·감각 저하·운동 장애",
                  "손가락이 창백하거나 파래지고 차가워지는 변화",
                  "수술 상처의 발적·열감·고름 또는 발열",
                  "부목·석고가 젖거나 깨져 고정이 유지되지 않는 경우"
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <ShieldCheck aria-hidden="true" className="mt-1 shrink-0 text-red-700" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="bg-calm px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="치료 후 확인"
              title="골절 안정성에 따라 필요한 시기에 정렬 변화를 확인합니다"
              description="손목 골절은 처음 정렬이 괜찮아 보여도 부종 변화와 골절 안정성에 따라 추적 관찰 중 전위가 진행될 수 있어, 담당 의료진이 정한 시기에 X-ray로 확인합니다."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {followUpItems.map((item) => (
                <article key={item} className="rounded-lg border border-line bg-white p-6">
                  <p className="text-base leading-7 text-muted">{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="자주 묻는 질문"
              title="자주 묻는 질문"
              description="아래 답변은 일반적인 교육 정보입니다. 개인별 판단은 진찰과 검사 결과를 함께 확인해 상담해야 합니다."
            />
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {faqItems.map((item) => (
                <article key={item.question} className="rounded-lg border border-line bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-bold leading-8 text-ink">{item.question}</h2>
                  <p className="mt-3 text-base leading-7 text-muted">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-white px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-2xl border border-line bg-calm p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-ink">의학적 검토와 근거</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              최근 검토일: {reviewedAt}. 미국정형외과학회·미국수부외과학회 임상진료지침과 환자자료,
              영국정형외과협회 지침 및 골절 후 골 건강 평가 권고를 바탕으로 일반 환자교육 범위에서 정리했습니다.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-extrabold">
              <a
                href="https://new.aaos.org/globalassets/quality-and-practice-resources/distal-radius/drfcpg.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-200 bg-white px-4 py-2 text-brand-800 hover:bg-brand-50"
              >
                AAOS/ASSH 임상진료지침
              </a>
              <a
                href="https://orthoinfo.aaos.org/en/diseases--conditions/distal-radius-fractures-broken-wrist"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-200 bg-white px-4 py-2 text-brand-800 hover:bg-brand-50"
              >
                AAOS 환자자료
              </a>
              <a
                href="https://www.boa.ac.uk/resource/boast-16-pdf.html"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-200 bg-white px-4 py-2 text-brand-800 hover:bg-brand-50"
              >
                BOAST 원위 요골 골절 지침
              </a>
              <a
                href="https://www.nice.org.uk/guidance/cg146/chapter/Recommendations"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-200 bg-white px-4 py-2 text-brand-800 hover:bg-brand-50"
              >
                NICE 골절 위험 평가
              </a>
            </div>
          </div>
        </section>

        <section className="bg-calm px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 rounded-lg border border-line bg-white p-6 shadow-sm lg:grid-cols-[1fr_320px] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold leading-tight text-ink">본원 손·손목 질환 안내와 함께 확인하세요</h2>
              <p className="mt-4 text-lg leading-8 text-muted">
                반복 사용 후 손목통증, 손저림, 손목터널증후군, 경추 신경 감별은 본원 손·손목 질환 안내에서
                함께 확인할 수 있습니다. 관절센터 페이지는 외상 후 손목 골절 판단에 집중합니다.
              </p>
            </div>
            <Link
              href={hospitalInfo.officialHospitalPages.jointPages.handWrist}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-800 px-5 py-3 font-extrabold text-white transition hover:bg-brand-900"
            >
              본원 손·손목질환 안내
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </section>

        <CTASection
          title="손목 골절 치료 방향은 영상검사와 진찰 소견을 함께 확인해 상담합니다"
          description="새기준병원 관절센터는 손목 골절에서 X-ray, 필요 시 CT, 손목 정렬, 통증 양상, 신경·힘줄 상태를 함께 확인해 보존치료와 수술적 고정 가능성을 상담합니다."
        />
      </main>
    </PageBackground>
  );
}
