import Image from "next/image";
import IconBadge from "./IconBadge";

const STEPS = [
  {
    num: "01",
    icon: "/images/Icon-5.png",
    title: "Tư Vấn & Tiếp Nhận",
    desc: "Lắng nghe nhu cầu, khảo sát hiện trạng sổ sách và tư vấn gói dịch vụ phù hợp nhất với quy mô doanh nghiệp của bạn.",
    img: "/images/video-conf.jpg",
  },
  {
    num: "02",
    icon: "/images/Icon-6.png",
    title: "Xử Lý & Tối Ưu",
    desc: "Hạch toán, kê khai và rà soát chứng từ; tối ưu nghĩa vụ thuế hợp pháp và xây dựng kế hoạch tài chính rõ ràng.",
    img: "/images/colleagues-price.jpg",
  },
  {
    num: "03",
    icon: "/images/Icon-7.png",
    title: "Báo Cáo & Đồng Hành",
    desc: "Lập báo cáo, nộp thuế đúng hạn và đồng hành hỗ trợ doanh nghiệp xuyên suốt, kể cả khi cần giải trình, thanh tra.",
    img: "/images/boss-employee.jpg",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-surface-gray py-20 lg:py-28">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Quy Trình Làm Việc</span>
            <h2 className="mt-3 max-w-md font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Quy Trình Kế Toán Đơn Giản &amp; Minh Bạch
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="text-slate3">
              Chúng tôi giúp việc quản lý tài chính trở nên dễ dàng qua một quy
              trình rõ ràng, bài bản — từ tư vấn đến báo cáo.
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">
                Đặt Lịch Tư Vấn <span className="btn-chip bg-white/20">→</span>
              </a>
              <a href="#services" className="btn-light shadow-soft">
                Dịch Vụ Của Chúng Tôi
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 space-y-8">
          {STEPS.map((s, i) => (
            <div
              key={s.num}
              className="grid items-center gap-8 lg:grid-cols-2"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="overflow-hidden rounded-3xl">
                  <Image
                    src={s.img}
                    alt={s.title}
                    width={640}
                    height={400}
                    className="h-72 w-full object-cover"
                  />
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-center gap-4">
                  <IconBadge icon={s.icon} size={56} />
                  <span className="font-heading text-5xl font-extrabold text-surface-line">
                    {s.num}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-ink">{s.title}</h3>
                <p className="mt-3 max-w-md text-slate3">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
