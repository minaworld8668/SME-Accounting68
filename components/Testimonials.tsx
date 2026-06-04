const ITEMS = [
  {
    title: "Dịch vụ xuất sắc!",
    quote:
      "Đội ngũ SME xử lý toàn bộ sổ sách và thuế rất gọn gàng. Lần đầu tôi thấy an tâm trong mùa quyết toán.",
    name: "Anh Nguyễn Minh",
    role: "Chủ doanh nghiệp nhỏ",
  },
  {
    title: "Đối tác đáng tin cậy",
    quote:
      "Họ không chỉ làm sổ sách mà còn tư vấn giúp tôi tối ưu chi phí và lập kế hoạch tốt hơn. Rất đáng giới thiệu!",
    name: "Chị Trần Thu Hà",
    role: "Founder Startup",
  },
  {
    title: "Chuyên nghiệp & nhanh chóng",
    quote:
      "Tỉ mỉ trong từng chứng từ, phản hồi nhanh. Sổ sách của công ty tôi luôn được lo chu đáo.",
    name: "Anh Lê Quốc",
    role: "DN Sản xuất",
  },
  {
    title: "Tiết kiệm thời gian & công sức",
    quote:
      "Trước đây sổ sách của tôi rất rối. Giờ mọi thứ đều ngăn nắp, rõ ràng và luôn đúng hạn.",
    name: "Chị Phạm Lan",
    role: "Chủ shop TMĐT",
  },
  {
    title: "Tư vấn thuế chuyên sâu",
    quote:
      "Chiến lược thuế của SME giúp chúng tôi giảm đáng kể nghĩa vụ thuế một cách hợp pháp. Rất biết ơn!",
    name: "Anh Hoàng Nam",
    role: "Giám đốc điều hành",
  },
  {
    title: "Hỗ trợ tận tâm",
    quote:
      "Đội ngũ tư vấn nhiệt tình, giải thích dễ hiểu mọi vướng mắc về thuế và bảo hiểm.",
    name: "Chị Đỗ Mai",
    role: "Freelancer",
  },
  {
    title: "Kết quả ổn định",
    quote:
      "Đồng hành cùng SME đã 3 năm, mùa quyết toán nào cũng suôn sẻ và không còn áp lực.",
    name: "Anh Vũ Hùng",
    role: "DN Thương mại",
  },
  {
    title: "Rất đáng tin cậy",
    quote:
      "Công ty kế toán tốt nhất tôi từng hợp tác. Chuyên nghiệp, minh bạch và hỗ trợ rất nhiệt tình.",
    name: "Chị Bùi Hương",
    role: "Chủ DN Dịch vụ",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-brand">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.8 5.4 21l1.4-7L1.6 9.3l7-.8z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* watermark */}
      <span className="pointer-events-none absolute left-1/2 top-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 select-none font-heading text-[14vw] font-extrabold uppercase tracking-tight text-surface-gray2">
        Testimonials
      </span>

      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">Khách Hàng Tin Tưởng</span>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
              Khách Hàng Nói Gì Về Dịch Vụ Của Chúng Tôi
            </h2>
          </div>

          <div className="columns-1 gap-5 sm:columns-2 [&>*]:mb-5">
            {ITEMS.map((t, i) => (
              <figure
                key={i}
                className="break-inside-avoid rounded-2xl border border-surface-line bg-surface-gray p-6"
              >
                <Stars />
                <figcaption className="mt-3 font-bold text-ink">
                  {t.title}
                </figcaption>
                <blockquote className="mt-2 text-sm leading-relaxed text-muted">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-4 border-t border-surface-line pt-3">
                  <div className="text-sm font-semibold text-ink">— {t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
