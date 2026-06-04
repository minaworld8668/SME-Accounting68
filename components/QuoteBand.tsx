export default function QuoteBand() {
  return (
    <section className="bg-white pt-20 lg:pt-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 left-0 h-56 w-56 rounded-full bg-brand/10 blur-2xl" />
          <h2 className="relative mx-auto max-w-4xl font-heading text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-[2.6rem] lg:leading-tight">
            &ldquo;Kế toán tốt không chỉ là những con số — đó là nền tảng cho
            mọi quyết định kinh doanh tự tin.&rdquo;
          </h2>
          <div className="relative mt-8 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white/90">
            <span className="flex -space-x-2">
              {["bg-brand", "bg-sky-300", "bg-white/70"].map((c, i) => (
                <span key={i} className={`h-6 w-6 rounded-full ring-2 ring-navy ${c}`} />
              ))}
            </span>
            Được 250+ doanh nghiệp tin tưởng
          </div>
        </div>
      </div>
    </section>
  );
}
