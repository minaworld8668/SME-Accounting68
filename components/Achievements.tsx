const STATS = [
  { v: "500", suf: "+", label: "Doanh Nghiệp Đồng Hành" },
  { v: "12K", suf: "+", label: "Tờ Khai Thuế Đã Nộp" },
  { v: "98", suf: "%", label: "Khách Hàng Hài Lòng" },
  { v: "300", suf: "+", label: "Hồ Sơ Quyết Toán" },
];

export default function Achievements() {
  return (
    <section className="bg-navy py-20 text-white lg:py-24">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-brand">
              Khách Hàng Hài Lòng
            </span>
            <h2 className="mt-3 max-w-xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Những Con Số Khẳng Định Chất Lượng
            </h2>
          </div>
          <a href="#contact" className="btn-primary">
            Bắt Đầu Ngay <span className="btn-chip bg-white/20">→</span>
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-10 sm:gap-y-12 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`px-2 lg:px-8 ${i !== 0 ? "lg:border-l lg:border-white/15" : ""}`}
            >
              <div className="font-heading text-5xl font-extrabold sm:text-6xl">
                {s.v}
                <span className="text-brand">{s.suf}</span>
              </div>
              <div className="mt-3 text-sm text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
