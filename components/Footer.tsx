import Logo from "./Logo";

const QUICK = ["Trang Chủ", "Về Chúng Tôi", "Dịch Vụ", "Đặt Lịch", "Liên Hệ"];

const SOCIAL = [
  { label: "Instagram", d: "M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5Zm5-1.2a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0ZM7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" },
  { label: "X", d: "M4 4h4l4 5.5L16.5 4H20l-6 7.8L20.5 20h-4l-4.3-5.8L7 20H3.5l6.4-8.3z" },
  { label: "LinkedIn", d: "M6.5 8.5v9M6.5 5.5v.01M11 17.5v-5a2.5 2.5 0 0 1 5 0v5M11 17.5v-9" },
  { label: "Pinterest", d: "M12 3a9 9 0 0 0-3.3 17.4c-.1-.7-.2-1.9 0-2.7l1-4.4s-.3-.5-.3-1.3c0-1.2.7-2.1 1.6-2.1.7 0 1.1.6 1.1 1.3 0 .8-.5 1.9-.7 3 .2.7.8 1.3 1.6 1.3 1.9 0 3.2-2.4 3.2-5.2 0-2.1-1.5-3.7-4.1-3.7-3 0-4.8 2.2-4.8 4.6 0 .9.3 1.5.7 2 .1.2.2.3.1.5l-.2 1c-.1.3-.3.4-.6.2-1.1-.5-1.7-1.9-1.7-3 0-2.5 2-5.4 6.1-5.4 3.3 0 5.5 2.4 5.5 5 0 3.4-1.9 5.9-4.6 5.9-.9 0-1.8-.5-2.1-1l-.6 2.3c-.2.8-.7 1.6-1 2.2A9 9 0 1 0 12 3Z" },
  { label: "YouTube", d: "M21.5 8.5a3 3 0 0 0-2-2C17.7 6 12 6 12 6s-5.7 0-7.5.5a3 3 0 0 0-2 2A31 31 0 0 0 2 12a31 31 0 0 0 .5 3.5 3 3 0 0 0 2 2C6.3 18 12 18 12 18s5.7 0 7.5-.5a3 3 0 0 0 2-2A31 31 0 0 0 22 12a31 31 0 0 0-.5-3.5ZM10 15V9l5 3z" },
];

function CheckDot() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand text-white">
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
        <path d="m5 12 4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy pb-8 pt-24 text-white">
      {/* watermark */}
      <div className="container-x pointer-events-none absolute inset-x-0 top-6 select-none text-center">
        <span className="font-heading text-[15vw] font-extrabold leading-none tracking-tight text-white/5">
          Kết Nối Ngay
        </span>
      </div>

      <div className="container-x relative">
        <div className="grid gap-8 rounded-[2rem] bg-navy-800 p-8 sm:p-10 lg:grid-cols-[1.3fr_1fr_1.4fr]">
          {/* brand */}
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Công ty TNHH Dịch Vụ Kế Toán SME — đối tác kế toán &amp; thuế tin
              cậy, đồng hành cùng doanh nghiệp SME trên mọi chặng đường phát
              triển.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white/80 transition-colors hover:bg-brand hover:text-white"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill={s.label === "X" || s.label === "YouTube" || s.label === "Pinterest" || s.label === "Instagram" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* quick links */}
          <div>
            <h3 className="text-lg font-bold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {QUICK.map((q) => (
                <li key={q}>
                  <a href="#" className="flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white">
                    <CheckDot />
                    {q}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* newsletter */}
          <div>
            <h3 className="font-heading text-2xl font-bold leading-snug text-white">
              Đăng Ký Nhận Bản Tin Của Chúng Tôi
            </h3>
            <form className="mt-6 flex items-center gap-3 border-b border-white/20 pb-2">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="w-full bg-transparent text-sm text-white placeholder-white/50 outline-none"
              />
              <button type="button" className="btn-primary shrink-0 whitespace-nowrap text-xs">
                Đăng Ký
              </button>
            </form>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-white/50 sm:flex-row">
          <p>© 2025 Công ty TNHH Dịch Vụ Kế Toán SME. Bảo lưu mọi quyền.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Chính Sách Bảo Mật</a>
            <a href="#" className="hover:text-white">Điều Khoản Sử Dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
