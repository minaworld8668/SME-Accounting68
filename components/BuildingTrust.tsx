import Image from "next/image";

export default function BuildingTrust() {
  return (
    <section className="bg-navy py-20 text-white lg:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Xây Dựng Niềm Tin Bằng Dịch Vụ Kế Toán &amp; Thuế Chính Xác
          </h2>
          <div>
            <p className="text-white/70">
              Với nhiều năm kinh nghiệm, chúng tôi cung cấp dịch vụ kế toán và
              thuế đáng tin cậy, được thiết kế riêng để giúp doanh nghiệp luôn
              tuân thủ và vững mạnh về tài chính. Đội ngũ kế toán viên tận tâm
              mang đến chiến lược rõ ràng, báo cáo minh bạch và tư vấn chuyên môn
              để bạn an tâm tập trung phát triển kinh doanh.
            </p>
            <a href="#why" className="btn-primary mt-6">
              Tìm Hiểu Thêm <span className="btn-chip bg-white/20">→</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Image + quote */}
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="/images/finance-staff.jpg"
              alt="Certified accountant at work"
              width={760}
              height={460}
              className="h-[24rem] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="max-w-md font-heading text-lg font-semibold leading-snug">
                &ldquo;Đằng sau mỗi doanh nghiệp thành công là một kế toán đáng
                tin cậy — người hiểu nhiều hơn cả những con số.&rdquo;
              </p>
              <a
                href="#why"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                Khám Phá Câu Chuyện
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-white">→</span>
              </a>
            </div>
          </div>

          {/* Stat card */}
          <div className="relative overflow-hidden rounded-3xl bg-brand p-8">
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-10 -left-6 h-44 w-44 rounded-full bg-white/10" />
            <p className="relative max-w-xs text-lg font-medium leading-snug text-white">
              Đội ngũ kế toán viên tận tâm mang đến chiến lược tài chính rõ ràng
            </p>
            <div className="relative mt-10">
              <div className="font-heading text-6xl font-extrabold text-white">
                87<span className="text-white/80">+</span>
              </div>
              <div className="mt-2 text-sm font-medium text-white/90">
                Doanh Nghiệp Đã Đồng Hành
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
