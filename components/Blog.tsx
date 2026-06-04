import Image from "next/image";

const POSTS = [
  {
    title: "Vì Sao Doanh Nghiệp Nên Rà Soát Sổ Sách Định Kỳ",
    img: "/images/team-training.jpg",
  },
  {
    title: "Cách Đọc Báo Cáo Tài Chính Để Ra Quyết Định Tốt Hơn",
    img: "/images/woman-financier.jpg",
  },
  {
    title: "Những Lưu Ý Quan Trọng Khi Quyết Toán Thuế Cuối Năm",
    img: "/images/team-graph.jpg",
  },
];

export default function Blog() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Tin Tức &amp; Chia Sẻ</span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Kiến Thức Kế Toán &amp; Thuế Mới Nhất
          </h2>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {POSTS.map((p) => (
            <article key={p.title} className="group">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src={p.img}
                  alt={p.title}
                  width={460}
                  height={300}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M3 9h18M8 2v4M16 2v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  31 Tháng 10, 2025
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Kế toán &amp; Thuế
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Cập nhật những kiến thức và quy định mới nhất về kế toán, thuế,
                giúp doanh nghiệp của bạn vận hành minh bạch và hiệu quả hơn.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
