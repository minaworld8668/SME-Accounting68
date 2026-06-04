import Image from "next/image";

export default function CtaBanner() {
  return (
    <section id="cta" className="bg-white pb-20 lg:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand">
          {/* diagonal stripes */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, transparent 0 38px, rgba(255,255,255,0.18) 38px 76px)",
            }}
          />
          <div className="relative grid items-center gap-6 px-8 py-12 sm:px-12 lg:grid-cols-2 lg:py-10">
            <div>
              <h2 className="max-w-md font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                Đặt Lịch Tư Vấn Kế Toán &amp; Thuế Miễn Phí Hôm Nay
              </h2>
              <a
                href="#"
                className="btn mt-7 bg-white text-brand hover:bg-white/90"
              >
                Đặt Lịch Tư Vấn
                <span className="btn-chip bg-brand text-white">→</span>
              </a>
            </div>
          </div>

          {/* businessman cutout */}
          <div className="absolute bottom-0 right-4 hidden h-[112%] w-[40%] items-end justify-end lg:flex">
            <Image
              src="/images/Untitled-2-1.png"
              alt="Consultant"
              width={420}
              height={520}
              className="h-full w-auto object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
