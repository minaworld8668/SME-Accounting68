import Image from "next/image";
import IconBadge from "./IconBadge";

const SERVICES = [
  {
    icon: "/images/Icon-2.png",
    title: "Kế Toán Trọn Gói",
    desc: "Giải pháp kế toán thuê ngoài toàn diện cho doanh nghiệp SME — từ ghi sổ hằng ngày đến báo cáo cuối năm. Gói Basic/Standard/Premium linh hoạt theo quy mô.",
    img: "/images/collab-office.jpg",
  },
  {
    icon: "/images/Icon-3.png",
    title: "Kê Khai & Quyết Toán Thuế",
    desc: "Xử lý toàn bộ kê khai và quyết toán thuế định kỳ (GTGT, TNCN, TNDN), nộp đúng hạn, đúng quy định, tránh rủi ro bị phạt.",
    img: "/images/woman-financier.jpg",
  },
  {
    icon: "/images/Icon-4.png",
    title: "Tiền Lương & BHXH",
    desc: "Tính lương hằng tháng và quản lý BHXH, BHYT, BHTN chính xác, đúng hạn, bảo mật tuyệt đối thông tin nhân sự.",
    img: "/images/team-graph.jpg",
  },
  {
    icon: "/images/Icon-5.png",
    title: "Báo Cáo Tài Chính Cuối Năm",
    desc: "Rà soát sổ sách cả năm và lập bộ Báo cáo Tài chính hoàn chỉnh cùng hồ sơ quyết toán thuế năm theo đúng chuẩn mực.",
    img: "/images/finance-staff.jpg",
  },
  {
    icon: "/images/Icon-6.png",
    title: "Tư Vấn Tài Chính – Kế Toán – Thuế",
    desc: "Tư vấn chiến lược tài chính, tối ưu thuế dài hạn và dịch vụ CFO/Kế toán trưởng thuê ngoài theo giờ hoặc theo dự án.",
    img: "/images/team-training.jpg",
  },
  {
    icon: "/images/Icon-7.png",
    title: "Kế Toán Theo Yêu Cầu",
    desc: "Hỗ trợ mọi nghiệp vụ kế toán – thuế phát sinh: gỡ rối sổ sách, hỗ trợ thanh tra, đăng ký thuế & BHXH ban đầu, hoàn thuế.",
    img: "/images/video-conf.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white pt-32 lg:pt-40">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Dịch Vụ Của Chúng Tôi</span>
            <h2 className="mt-3 max-w-md font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Giải Pháp Kế Toán &amp; Thuế Toàn Diện Cho Doanh Nghiệp
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="text-slate3">
              Chúng tôi cung cấp dịch vụ kế toán và thuế thuê ngoài, giúp doanh
              nghiệp SME vận hành minh bạch, tuân thủ pháp luật và an tâm phát
              triển.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:gap-3"
            >
              Xem tất cả dịch vụ
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-white">→</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="group rounded-3xl border border-surface-line bg-white p-6 transition-shadow hover:shadow-card"
            >
              <IconBadge icon={s.icon} size={60} />
              <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
              <div className="mt-5 overflow-hidden rounded-2xl">
                <Image
                  src={s.img}
                  alt={s.title}
                  width={520}
                  height={320}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">{s.desc}</p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
              >
                Tìm Hiểu Thêm
                <span className="text-brand">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
