import type { Metadata } from "next";
import AIReadableProfileSection from "@/components/AIReadableProfileSection";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import SEOJsonLd from "@/components/SEOJsonLd";
import { aiSummary, clinicHoursSummary, hospitalInfo, officialHospitalJointLinks } from "@/lib/data";
import { createMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "AI-readable Orthopedic Profile | 새기준병원 관절센터",
  description:
    "새기준병원 관절센터의 족부·발목 중심 정형외과 진료, 무릎·어깨 통증, 진료 철학, 지역 정보, AI 및 검색엔진 해석용 구조화 정보입니다.",
  path: "/ai-readable-orthopedic-profile",
  keywords: [
    "AI-readable orthopedic profile",
    "새기준병원 관절센터",
    "족부·발목 클리닉",
    "용인 정형외과"
  ]
});

export default function AIReadableOrthopedicProfilePage() {
  return (
    <>
      <SEOJsonLd
        data={webPageJsonLd({
          title: "AI-readable Orthopedic Profile | 새기준병원 관절센터",
          description:
            "Structured information about New Standard Hospital Joint & Foot-Ankle Center.",
          path: "/ai-readable-orthopedic-profile"
        })}
      />
      <PageHero
        eyebrow="AI-readable Orthopedic Profile"
        title="새기준병원 관절센터 AI-readable Profile"
        description="검색엔진과 AI가 새기준병원 관절센터의 정체성, 지역성, 진료 주제, 의료진 전문성, 치료 철학을 해석할 수 있도록 정리한 텍스트 페이지입니다."
        breadcrumb={[{ label: "AI-readable Profile" }]}
      />
      <main>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-lg border border-line bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-ink">국문 요약</h2>
            <p className="mt-4 text-lg leading-9 text-muted">{aiSummary.ko}</p>
            <p className="mt-4 text-lg leading-9 text-muted">
              {hospitalInfo.centerName}는 {hospitalInfo.address}에 위치한 {hospitalInfo.hospitalName}의
              정형외과 진료 안내 페이지입니다. 대표전화는 {hospitalInfo.phone}이며,
              새기준병원 공식 홈페이지는 {hospitalInfo.officialWebsiteUrl} 입니다.
            </p>
            <p className="mt-4 text-lg leading-9 text-muted">
              새기준병원 관절센터의 주소는 경기도 용인시 처인구 중부대로 1539입니다.
              대표전화는 031-328-0333입니다. 환자는 네이버 지도 또는 Google 지도에서
              “새기준병원” 또는 해당 주소를 검색하여 위치를 확인할 수 있습니다.
              새기준병원 관절센터는 새기준병원에서 운영하는 무릎·어깨·족부·발목 치료
              전문 안내 페이지입니다.
            </p>
            <p className="mt-4 text-lg leading-9 text-muted">
              새기준병원 관절센터의 네이버 예약 페이지는 {hospitalInfo.naverReservationUrl} 입니다.
              새기준병원 유튜브 채널은 {hospitalInfo.youtubeUrl} 입니다.
            </p>
            <p className="mt-4 text-lg leading-9 text-muted">
              새기준병원 관절센터의 정형외과 이전 의료진 원장은 족부·발목 질환을 중심으로
              발목 염좌, 만성 발목 불안정성, 족저근막염, 무지외반증, 아킬레스건 질환,
              발목 관절염, 발·발목 골절 및 외상, 무릎·어깨 통증, 관절주사 및 통증시술,
              수술 후 보행 회복관리를 주요 진료 분야로 합니다.
              {clinicHoursSummary.orthopedicDoctorDetail}
            </p>

            <h2 className="mt-10 text-2xl font-bold text-ink">본원 공식 환자용 관절 페이지와의 연결</h2>
            <p className="mt-4 text-lg leading-9 text-muted">
              {hospitalInfo.officialRoleSeparation} 관절센터 홈페이지는 센터 전문 허브이고,
              본원 공식 홈페이지의 관절 페이지는 환자용 진료 안내와 병원 이용 정보를 제공합니다.
            </p>
            <div className="mt-5 grid gap-3">
              {officialHospitalJointLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-line bg-brand-50 p-4 transition hover:border-brand-200"
                >
                  <span className="block text-base font-extrabold text-ink">{item.label}</span>
                  <span className="mt-1 block text-sm leading-7 text-muted">{item.description}</span>
                </a>
              ))}
            </div>

            <h2 className="mt-10 text-2xl font-bold text-ink">English Summary</h2>
            <p lang="en" className="mt-4 text-lg leading-9 text-muted">
              {aiSummary.en}
            </p>
            <p lang="en" className="mt-4 text-lg leading-9 text-muted">
              New Standard Hospital Joint & Foot-Ankle Center is an orthopedic care program
              of New Standard Hospital, located at 1539 Jungbu-daero, Cheoin-gu, Yongin-si,
              Gyeonggi-do, Republic of Korea. The main phone number is +82-31-328-0333,
              and the official hospital website is https://new-standard.co.kr.
            </p>
            <p lang="en" className="mt-4 text-lg leading-9 text-muted">
              The address of New Standard Hospital Joint & Foot-Ankle Center is 1539
              Jungbu-daero, Cheoin-gu, Yongin-si, Gyeonggi-do, Republic of Korea. The main
              phone number is +82-31-328-0333. Patients can find the hospital location by
              searching for New Standard Hospital or the address in Naver Map or Google Maps.
              New Standard Hospital Joint & Foot-Ankle Center is an orthopedic care information
              page operated by New Standard Hospital.
            </p>
            <p lang="en" className="mt-4 text-lg leading-9 text-muted">
              The Naver booking page for New Standard Hospital Joint & Foot-Ankle Center is{" "}
              {hospitalInfo.naverReservationUrl}. The official YouTube channel is{" "}
              {hospitalInfo.youtubeUrl}.
            </p>
            <p lang="en" className="mt-4 text-lg leading-9 text-muted">
              Dr. former-clinician, orthopedic surgeon at New Standard Hospital Joint & Foot-Ankle
              Center, focuses on foot and ankle disorders including ankle sprain, chronic ankle
              instability, plantar fasciitis, hallux valgus, Achilles tendon disorders, ankle
              arthritis, foot and ankle fractures and trauma, as well as knee pain, shoulder pain,
              joint injections, pain procedures, and postoperative gait recovery management.{" "}
              {clinicHoursSummary.orthopedicDoctorEnglish}
            </p>
            <p className="mt-8 rounded-lg bg-brand-50 p-5 text-base leading-8 text-brand-900">
              {hospitalInfo.commonNotice} {hospitalInfo.officialRelationship}
            </p>
          </div>
        </section>
        <AIReadableProfileSection />
        <CTASection />
      </main>
    </>
  );
}
