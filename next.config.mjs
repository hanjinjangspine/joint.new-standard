/** @type {import('next').NextConfig} */
const isIndexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

const legacyPatientGuideRedirects = [
  ["03_테니스엘보", "v4.4", "tennis-elbow"],
  ["08_어깨석회화건염", "v4.4", "calcific-tendinitis"],
  ["09_수근관증후군", "v4.4", "carpal-tunnel-syndrome"],
  ["10_발목외측인대손상", "v4.4", "lateral-ankle-ligament-injury"],
  ["11_반월상연골판파열", "v4.4", "meniscus-tear"],
  ["12_무릎전방십자인대파열", "v4.4", "acl-tear"],
  ["13_무릎연골결손_카티스템", "v4.4", "knee-cartilage-defect"],
  ["14_무릎관절염_인공무릎관절치환술", "v4.4", "knee-osteoarthritis-replacement"],
  ["15_골절_CRIF_ORIF", "v4.4", "fracture-fixation"],
  ["20_무지외반증_MICA", "v4.4", "hallux-valgus-mica"],
  ["21_어깨회전근개파열_관절경봉합술", "v4.4", "rotator-cuff-tear"],
  ["22_어깨탈구_방카르트봉합술", "v4.4", "shoulder-dislocation-bankart"],
  ["23_무릎관절염_O자다리교정술_HTO", "v4.4", "knee-osteotomy-hto"],
  ["24_견봉쇄골관절탈구_오구쇄골인대재건술", "v4.4", "ac-joint-dislocation"],
  ["25_방아쇠수지_내시경A1pulley유리술", "v4.4", "trigger-finger"],
  ["26_대퇴골두무혈성괴사_AVN_THA_THR_Bipolar", "v4.4", "femoral-head-osteonecrosis"],
  ["27_무릎내측측부인대손상_MCL_봉합재건술", "v4.4", "mcl-injury"],
  ["28_무릎후방십자인대손상_PCL_관절경재건술", "v4.4", "pcl-tear"],
  ["29_어깨관절염_광범위회전근개파열_근위상완골골절_인공관절치환술", "v4.4", "shoulder-arthroplasty"],
  ["30_오구쇄골인대손상_급성고정_만성재건술", "v4.4", "ac-joint-dislocation"],
  ["31_콜레스골절_원위요골골절_ORIF", "v4.4", "/wrist/distal-radius-fracture"],
  ["32_발목삼과골절_ORIF", "v4.4", "trimalleolar-ankle-fracture"],
  ["33_경골간부골절_골수강내금속정_IMN", "v4.4", "tibial-shaft-fracture"],
  ["35_오십견_유착성관절낭염_관절경관절낭유리술_선택적견봉하감압술", "v4.4", "frozen-shoulder"],
  ["35_오십견_유착성관절낭염_관절경관절낭유리술_선택적점액낭절제술", "v4.5", "frozen-shoulder"],
  ["36_회전근개건병증_견봉하삼각근하점액낭염_상완이두근장두건초염", "v4.5", "shoulder-tendinopathy-bursitis"]
];

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Older filenames included a clinician credit between the known topic and suffix.
    return legacyPatientGuideRedirects.map(([topic, version, destination]) => ({
      source: `/patient-guides/${encodeURIComponent(topic + "_")}:legacyCredit((?:%[0-9A-Fa-f]{2}){9})${encodeURIComponent("원장_환자안내_" + version)}.pdf`,
      destination: destination.startsWith("/") ? destination : `/patient-guides/${destination}`,
      permanent: true
    }));
  },
  async headers() {
    const headers = [
      {
        source: "/patient-guides/pdfs/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, follow"
          }
        ]
      }
    ];

    // Vercel 기본 도메인(*.vercel.app)은 운영 도메인의 중복 호스트이므로 색인하지 않는다.
    // robots.txt로 막으면 Google이 이 헤더를 읽지 못하므로 헤더로만 처리한다.
    headers.push({
      source: "/:path*",
      has: [{ type: "host", value: ".*\\.vercel\\.app" }],
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow"
        }
      ]
    });

    if (!isIndexable) {
      headers.push({
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow"
          }
        ]
      });
    }

    return headers;
  }
};

export default nextConfig;
