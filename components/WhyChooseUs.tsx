import Image from "next/image";

const FEATURES = [
  {
    title: "Chính Xác & Đúng Hạn",
    desc: "Sổ sách và báo cáo luôn chính xác, nộp đúng hạn — giúp doanh nghiệp tránh sai sót và rủi ro bị phạt về thuế.",
  },
  {
    title: "Bảo Mật & Chuyên Nghiệp",
    desc: "Dữ liệu tài chính, lương và nhân sự được bảo mật tuyệt đối theo tiêu chuẩn an toàn thông tin cao nhất.",
  },
  {
    title: "Đội Ngũ Giàu Kinh Nghiệm",
    desc: "Chuyên viên kế toán, thuế giàu kinh nghiệm, luôn cập nhật quy định mới, đồng hành cùng doanh nghiệp mọi giai đoạn.",
  },
];

function Check() {
  return (
    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="m5 12 4 4 10-10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-white py-20 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {/* Left visuals */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="/images/collab-office.jpg"
              alt="Accounting team collaborating"
              width={640}
              height={460}
              className="h-[26rem] w-full object-cover"
            />
            <button className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-card transition-transform hover:scale-110">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <div className="mt-5 max-w-xs rounded-3xl bg-navy p-6 text-white sm:absolute sm:-bottom-8 sm:right-6 sm:mt-0">
            <p className="text-sm leading-relaxed text-white/90">
              Đội ngũ của chúng tôi luôn sẵn sàng tư vấn chuyên môn &amp; giải
              pháp thực tế cho doanh nghiệp bạn.
            </p>
            <a href="#contact" className="btn-primary mt-4 text-xs">
              Tư Vấn Ngay <span className="btn-chip bg-white/20">→</span>
            </a>
          </div>
        </div>

        {/* Right content */}
        <div>
          <span className="eyebrow">Vì Sao Chọn Chúng Tôi</span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Vì Sao Doanh Nghiệp Tin Tưởng Dịch Vụ Kế Toán &amp; Thuế Của SME
          </h2>
          <p className="mt-5 text-slate3">
            Chúng tôi kết hợp chuyên môn vững vàng với cách phục vụ tận tâm để
            mang đến dịch vụ kế toán và thuế đáng tin cậy. Sứ mệnh của chúng tôi
            là giúp doanh nghiệp luôn tự tin về tài chính, tuân thủ pháp luật và
            sẵn sàng tăng trưởng.
          </p>
          <div className="mt-8 space-y-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex gap-4">
                <Check />
                <div>
                  <h3 className="text-lg font-bold text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
