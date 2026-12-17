import Image from "next/image";
import { doctorProfile } from "@/lib/data";

export default function DoctorPortrait({ priority = false }: { priority?: boolean }) {
  return (
    <div className="staff-photo" data-staff-photo="bu" data-media-source="hospital-photo" data-photo-ownership-marked="true">
      <Image
        src="/images/doctors/doctor-card-2026-12-bu.webp"
        alt={doctorProfile.imageAlt}
        width={867}
        height={1464}
        unoptimized
        priority={priority}
      />
      <span className="photo-ownership-badge" aria-hidden="true">© 새기준병원 관절센터 · 무단 복제 금지</span>
    </div>
  );
}
