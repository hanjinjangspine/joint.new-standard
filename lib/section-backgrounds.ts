import type { CSSProperties } from "react";

// Authored section and page keys. New pages keep their base gradient until artwork is assigned.
const sectionArtwork = new Set([
  "/ai-readable-orthopedic-profile",
  "/column",
  "/column/ankle-instability",
  "/column/ankle-ligament-tear-treatment",
  "/column/arm-raising-shoulder-pain",
  "/column/arthroscopy-timing",
  "/column/foot-ankle-mis",
  "/column/frozen-shoulder-vs-rotator-cuff",
  "/column/hallux-valgus",
  "/column/knee-arthritis-injection",
  "/column/knee-joint-effusion",
  "/column/knee-mri-timing",
  "/column/knee-pain-yongin",
  "/column/meniscus-tear-surgery",
  "/column/plantar-pain-differential",
  "/column/rotator-cuff-surgery-decision",
  "/column/shoulder-mri-timing",
  "/column/shoulder-night-pain",
  "/column/shoulder-pain-yongin",
  "/column/shoulder-vs-cervical-disc",
  "/column/stair-descent-knee-pain",
  "/column/yongin-ankle-pain-repeated-sprain",
  "/contact",
  "/doctor",
  "/foot-ankle",
  "/foot-ankle-mis",
  "/hand-wrist-elbow",
  "/hip",
  "/home/care-links",
  "/home/consultation",
  "/home/faq",
  "/home/guides",
  "/home/hero",
  "/home/specialties",
  "/injection-pain",
  "/knee",
  "/minimally-invasive-surgery",
  "/osteoporosis-fracture",
  "/patient-guides",
  "/patient-guides/ac-joint-dislocation",
  "/patient-guides/acl-tear",
  "/patient-guides/calcific-tendinitis",
  "/patient-guides/carpal-tunnel-syndrome",
  "/patient-guides/femoral-head-osteonecrosis",
  "/patient-guides/fracture-fixation",
  "/patient-guides/frozen-shoulder",
  "/patient-guides/hallux-valgus-mica",
  "/patient-guides/knee-cartilage-defect",
  "/patient-guides/knee-osteoarthritis-replacement",
  "/patient-guides/knee-osteotomy-hto",
  "/patient-guides/lateral-ankle-ligament-injury",
  "/patient-guides/mcl-injury",
  "/patient-guides/meniscus-tear",
  "/patient-guides/pcl-tear",
  "/patient-guides/rotator-cuff-tear",
  "/patient-guides/scaphoid-fracture",
  "/patient-guides/shoulder-arthroplasty",
  "/patient-guides/shoulder-dislocation-bankart",
  "/patient-guides/shoulder-tendinopathy-bursitis",
  "/patient-guides/tennis-elbow",
  "/patient-guides/tibial-shaft-fracture",
  "/patient-guides/trigger-finger",
  "/patient-guides/trimalleolar-ankle-fracture",
  "/recovery",
  "/shoulder",
  "/wrist/distal-radius-fracture",
]);

export function getSectionArtwork(key?: string) {
  if (!key || !sectionArtwork.has(key)) return undefined;

  return `url("/images/section-backgrounds${key}.webp")`;
}

export function sectionBackground(key?: string) {
  const artwork = getSectionArtwork(key);
  if (!artwork) return {};

  return {
    "data-section-background": key,
    style: { "--section-artwork": artwork } as CSSProperties
  };
}
