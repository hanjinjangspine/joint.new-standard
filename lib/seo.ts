import type { Metadata } from "next";
import {
  aiSummary,
  defaultKeywords,
  doctorProfile,
  faqItems,
  clinicHoursSummary,
  hospitalInfo,
  SITE_URL
} from "@/lib/data";
import { contentUpdatedAt } from "@/lib/content-dates";
import { officialHospitalPages, siteConfig } from "@/lib/site";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

export function createMetadata({
  title,
  description,
  path = "/",
  keywords = []
}: MetadataInput): Metadata {
  const url = new URL(path, SITE_URL).toString();

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : defaultKeywords,
    robots: siteConfig.noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true
          }
        }
      : {
          index: true,
          follow: true
        },
    alternates: {
      canonical: url
    },
    twitter: { card: "summary_large_image", title, description, images: [new URL("/og/og-joint-center.png", SITE_URL).toString()] },
    openGraph: {
      title,
      description,
      url,
      siteName: hospitalInfo.centerName,
      locale: "ko_KR",
      type: "website",
      images: [
        {
          url: new URL("/og/og-joint-center.png", SITE_URL).toString(),
          width: 1200,
          height: 630,
          alt: "새기준병원 관절센터 대표 이미지"
        }
      ]
    }
  };
}

const officialEntityUrls = Array.from(new Set([
  hospitalInfo.officialWebsiteUrl,
  officialHospitalPages.medicalStaff,
  officialHospitalPages.jointPages.knee,
  officialHospitalPages.jointPages.shoulder,
  officialHospitalPages.jointPages.footAnkle,
  officialHospitalPages.jointPages.handWrist,
  officialHospitalPages.jointPages.persistentPostoperativePain,
  officialHospitalPages.physicalRehab
]));

const officialSameAs = [
  hospitalInfo.officialWebsiteUrl,
  hospitalInfo.officialHospitalPages.jointPages.knee,
  hospitalInfo.officialHospitalPages.jointPages.shoulder,
  hospitalInfo.officialHospitalPages.jointPages.footAnkle,
  hospitalInfo.officialHospitalPages.jointPages.nonSurgicalJointCare,
  hospitalInfo.officialHospitalPages.jointPages.persistentPostoperativePain,
  hospitalInfo.officialHospitalPages.rehabCenter,
  hospitalInfo.naverMapUrl,
  hospitalInfo.naverReservationUrl,
  hospitalInfo.youtubeUrl
];

const mainTopics = [
  "족부·발목 질환",
  "발목 염좌",
  "만성 발목 불안정성",
  "족저근막염",
  "무지외반증",
  "아킬레스건 질환",
  "발목 관절염",
  "발·발목 골절 및 외상",
  "무릎통증",
  "어깨통증",
  "족부·발목 수술 판단",
  "관절주사",
  "통증시술",
  "관절내시경",
  "치료 후 보행 회복관리",
  "Knee Pain",
  "Shoulder Pain",
  "Foot and Ankle Disorders",
  "Hallux Valgus",
  "Ankle Instability",
  "Ankle Ligament Injury",
  "Plantar Fasciitis",
  "Joint Injections",
  "Pain Procedures",
  "Arthroscopy",
  "Minimally Invasive Foot and Ankle Surgery",
  "Postoperative Recovery Management"
];

export function entityGraphJsonLd() {
  const clinicId = `${SITE_URL}#joint-foot-ankle-center`;
  const hospitalId = "https://new-standard.co.kr/#hospital";
  const logoUrl = new URL(hospitalInfo.logoPath, SITE_URL).toString();
  const openingHoursSpecification = [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "12:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:30",
      closes: "17:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:30",
      closes: "12:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "13:00"
    }
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        url: SITE_URL,
        name: hospitalInfo.centerName,
        alternateName: hospitalInfo.englishName,
        inLanguage: "ko-KR",
        description: aiSummary.ko,
        publisher: { "@id": hospitalId },
        relatedLink: officialEntityUrls
      },
      {
        "@type": ["MedicalClinic", "LocalBusiness", "MedicalOrganization"],
        "@id": clinicId,
        name: hospitalInfo.centerName,
        alternateName: hospitalInfo.englishName,
        url: SITE_URL,
        logo: logoUrl,
        hasMap: hospitalInfo.naverMapUrl,
        parentOrganization: {
          "@type": "Hospital",
          "@id": hospitalId,
          name: hospitalInfo.hospitalName,
          url: hospitalInfo.officialWebsiteUrl
        },
        medicalSpecialty: [
          "Orthopedic Surgery",
          "Foot and Ankle Surgery",
          "Sports Medicine",
          "Arthroscopy"
        ],
        availableService: [
          "족부·발목 질환 진료",
          "무릎 통증 진료",
          "어깨 통증 진료",
          "관절 비수술 치료",
          "관절 수술 판단",
          "초음파 유도 주사치료",
          "족부·발목 수술 판단",
          "치료 후 보행 회복관리"
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "중부대로 1539",
          addressLocality: "처인구, 용인시",
          addressRegion: "경기도",
          addressCountry: "KR"
        },
        areaServed: ["용인시", "처인구", "경기도"],
        telephone: hospitalInfo.phone,
        openingHoursSpecification,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: hospitalInfo.phone,
          contactType: "hospital main phone",
          areaServed: "KR",
          availableLanguage: ["ko"]
        },
        potentialAction: {
          "@type": "ReserveAction",
          target: hospitalInfo.naverReservationUrl,
          name: "Naver Booking"
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Schedule note",
            value:
              "진료 일정은 의료진 사정 및 병원 상황에 따라 변경될 수 있으므로 내원 전 대표전화 031-328-0333으로 확인해 주세요."
          },
          {
            "@type": "PropertyValue",
            name: "Dr. Kihyun Bu schedule summary",
            value: "Monday to Friday: morning and afternoon clinic; Saturday: rotating clinic; Sunday: off."
          }
        ],
        description:
          "Provides information centered on foot and ankle disorders, with knee pain, shoulder pain, non-surgical care, surgery when appropriate, and postoperative gait recovery management.",
        knowsAbout: mainTopics,
        subjectOf: officialEntityUrls.map((url) => ({
          "@type": "WebPage",
          url
        }))
      },
      {
        "@type": "Hospital",
        "@id": hospitalId,
        name: hospitalInfo.hospitalName,
        department: { "@id": clinicId },
        employee: [
          { "@id": "https://joint.new-standard.co.kr/doctor#bu-kihyun" },
          { "@id": "https://joint.new-standard.co.kr/doctor#former-clinician" }
        ],
        url: hospitalInfo.officialWebsiteUrl,
        logo: logoUrl,
        sameAs: [hospitalInfo.naverMapUrl, hospitalInfo.youtubeUrl],
        telephone: hospitalInfo.phone,
        openingHoursSpecification,
        address: {
          "@type": "PostalAddress",
          streetAddress: "중부대로 1539",
          addressLocality: "처인구, 용인시",
          addressRegion: "경기도",
          addressCountry: "KR"
        }
      },
      {
        "@type": ["Person", "Physician"],
        "@id": "https://joint.new-standard.co.kr/doctor#bu-kihyun",
        name: doctorProfile.name,
        url: new URL("/doctor", SITE_URL).toString(),
        image: new URL(doctorProfile.imageSrc, SITE_URL).toString(),
        medicalSpecialty: "Orthopedic Surgery",
        affiliation: { "@id": clinicId },
        worksFor: { "@id": hospitalId },
        jobTitle: doctorProfile.title,
        additionalProperty: {
          "@type": "PropertyValue",
          name: "Outpatient schedule",
          value: clinicHoursSummary.orthopedicDoctorEnglish
        },
        knowsAbout: [
          "Shoulder arthroscopy",
          "Knee arthroscopy",
          "Shoulder pain",
          "Knee pain",
          "Joint replacement",
          "Fractures and trauma",
          "Joint injections and pain management",
          "Postoperative recovery management"
        ],
        memberOf: doctorProfile.activities
          .filter((activity) => activity.includes("학회"))
          .map((activity) => ({
            "@type": "Organization",
            name: activity.replace(" 정회원", "")
          }))
      },
      {
        "@type": ["Person", "Physician"],
        "@id": "https://joint.new-standard.co.kr/doctor#former-clinician",
        name: "이전 의료진 원장",
        medicalSpecialty: "Orthopedic Surgery",
        worksFor: { "@id": hospitalId }
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}#minimally-invasive-foot-ankle-surgery`,
        name: "Minimally Invasive Foot and Ankle Surgery",
        procedureType: "Orthopedic procedure",
        bodyLocation: "Foot and ankle",
        description:
          "Considers minimally invasive treatment when appropriate after diagnosis, imaging review, symptom assessment, and patient condition evaluation."
      }
    ]
  };
}

// 페이지별 실제 주제. 목록에 없는 페이지는 관절센터 엔티티만 about으로 둔다.
const pageTopics: Record<string, string[]> = {
  "/": ["무릎 통증", "어깨 통증", "족부·발목 질환", "손·손목·팔꿈치 질환", "고관절 질환", "골절"],
  "/knee": ["무릎 통증", "무릎 관절염", "반월상 연골판 손상", "십자인대 손상"],
  "/shoulder": ["어깨 통증", "회전근개 파열", "오십견", "석회화 건염"],
  "/foot-ankle": ["족부·발목 통증", "발목 염좌", "만성 발목 불안정성", "족저근막염", "무지외반증", "아킬레스건 질환"],
  "/foot-ankle-mis": ["족부·발목 최소침습수술", "무지외반증", "발목 인대 손상"],
  "/hand-wrist-elbow": ["손·손목·팔꿈치 통증", "수근관 증후군", "방아쇠수지", "테니스 엘보"],
  "/hip": ["고관절 통증", "대퇴골두 무혈성 괴사"],
  "/injection-pain": ["관절주사", "통증시술", "관절 비수술 치료"],
  "/minimally-invasive-surgery": ["관절수술 판단", "관절내시경", "인공관절 수술"],
  "/osteoporosis-fracture": ["골다공증 골절"],
  "/recovery": ["치료 후 회복관리", "보행 회복"],
  "/wrist/distal-radius-fracture": ["요골 원위부 골절"]
};

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}#home-page`,
        name: "새기준병원 관절센터",
        url: SITE_URL,
        isPartOf: { "@id": `${SITE_URL}#website` },
        about: pageTopics["/"],
        dateModified: contentUpdatedAt["/"],
        relatedLink: officialSameAs
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "새기준병원 관절센터",
            item: SITE_URL
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}#faq`,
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

export function webPageJsonLd({
  title,
  description,
  path
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = new URL(path, SITE_URL).toString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalWebPage", "WebPage"],
        "@id": `${url}#webpage`,
        name: title,
        description,
        url,
        inLanguage: "ko-KR",
        ...(path === "/doctor" ? { mainEntity: { "@id": "https://joint.new-standard.co.kr/doctor#bu-kihyun" } } : {}),
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(contentUpdatedAt[path] ? { dateModified: contentUpdatedAt[path] } : {}),
    ...(path === "/knee" ? { citation: ["https://www.orthoinfo.org/diseases--conditions/arthritis-of-the-knee/"] } : {}),
        author: { "@id": "https://new-standard.co.kr/#hospital" },
        publisher: { "@id": "https://new-standard.co.kr/#hospital" },
        isPartOf: { "@id": `${SITE_URL}#website` },
        about: [{ "@id": `${SITE_URL}#joint-foot-ankle-center` }, ...(pageTopics[path] ?? [])]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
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
            name: title,
            item: url
          }
        ]
      }
    ]
  };
}
