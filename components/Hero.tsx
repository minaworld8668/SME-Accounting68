import Image from "next/image";

const STATS = [
  { v: "15", suf: "+", label: "Năm Kinh Nghiệm" },
  { v: "1200", suf: "+", label: "Hồ Sơ Thuế Đã Nộp" },
  { v: "98", suf: "%", label: "Khách Hàng Gắn Bó" },
];

const CLIENTS = [1, 2, 3, 4, 5, 6].map((n) => `/images/Client-${n}.png`);

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-soft pt-20">
      {/* background image on the right */}
      <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
        <Image
          src="/images/hero-handshake.jpg"
          alt="Professional accountants shaking hands"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-soft via-brand-soft/30 to-transparent" />
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-10 py-16 lg:min-h-[34rem] lg:py-24">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand shadow-soft">
              <span className="h-2 w-2 rounded-full bg-brand" /> Chuyên Gia Kế Toán &amp; Thuế
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              Kế Toán Trọn Gói<br />Chuyên Nghiệp
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate3">
              Giải pháp kế toán và thuế thuê ngoài toàn diện dành cho doanh
              nghiệp SME. Chúng tôi đồng hành cùng doanh nghiệp bằng quy trình
              minh bạch, tuân thủ chặt chẽ các quy định pháp luật và đảm bảo mọi
              nghĩa vụ tài chính được thực hiện chính xác, đúng hạn.
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate3">
              Để bạn vững tâm vận hành, tối ưu nguồn lực và tập trung kiến tạo
              những giá trị tăng trưởng bền vững cho doanh nghiệp.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-primary">
                Tư Vấn Miễn Phí
                <span className="btn-chip bg-white/20">→</span>
              </a>
              <a href="#services" className="btn-light shadow-soft">
                Xem Dịch Vụ
              </a>
            </div>
          </div>
        </div>

        {/* Stats + clients bar */}
        <div className="relative -mb-12 translate-y-12 rounded-3xl bg-white p-6 shadow-card sm:p-8 lg:-mb-16 lg:translate-y-16">
          <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
            <div className="grid grid-cols-3 gap-6 sm:gap-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
                    {s.v}
                    <span className="text-brand">{s.suf}</span>
                  </div>
                  <div className="mt-1 text-sm text-muted">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="lg:border-l lg:border-surface-line lg:pl-12">
              <div className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
                Được Doanh Nghiệp Tin Dùng
              </div>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 opacity-70">
                {CLIENTS.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt="Client logo"
                    width={96}
                    height={28}
                    className="h-6 w-auto object-contain grayscale"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
