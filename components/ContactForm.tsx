"use client";

import { useState } from "react";

const SERVICES = [
  "Kế Toán Trọn Gói",
  "Kê Khai & Quyết Toán Thuế",
  "Tiền Lương & BHXH",
  "Báo Cáo Tài Chính Cuối Năm",
  "Tư Vấn Tài Chính – Kế Toán – Thuế",
  "Kế Toán Theo Yêu Cầu",
];

const INFO = [
  {
    label: "Hotline",
    value: "0901 234 567",
    icon: (
      <path d="M6.5 3h3l1.5 4-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z" />
    ),
  },
  {
    label: "Email",
    value: "lienhe@ketoansme.vn",
    icon: (
      <path d="M4 6h16v12H4zM4 7l8 6 8-6" strokeWidth="1.6" fill="none" stroke="currentColor" />
    ),
  },
  {
    label: "Văn phòng",
    value: "Quận 1, TP. Hồ Chí Minh",
    icon: (
      <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Zm0-8.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    ),
  },
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="bg-surface-gray py-20 lg:py-28">
      <div className="container-x">
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-card lg:grid lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left — info panel */}
          <div className="relative overflow-hidden bg-navy p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-brand/20" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-52 w-52 rounded-full bg-brand/10" />
            <span className="relative text-sm font-semibold uppercase tracking-wide text-brand">
              Liên Hệ Với Chúng Tôi
            </span>
            <h2 className="relative mt-3 font-heading text-3xl font-bold leading-tight text-white">
              Nhận Tư Vấn Kế Toán &amp; Thuế Miễn Phí
            </h2>
            <p className="relative mt-4 text-sm leading-relaxed text-white/70">
              Để lại thông tin, đội ngũ chuyên viên của Kế Toán SME sẽ liên hệ
              tư vấn và báo giá phù hợp nhất cho doanh nghiệp của bạn trong thời
              gian sớm nhất.
            </p>

            <div className="relative mt-8 space-y-5">
              {INFO.map((i) => (
                <div key={i.label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      {i.icon}
                    </svg>
                  </span>
                  <div>
                    <div className="text-xs text-white/50">{i.label}</div>
                    <div className="text-sm font-semibold text-white">{i.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="p-8 sm:p-10">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand/10 text-brand">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="m5 12 4 4 10-10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">Cảm ơn bạn!</h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Yêu cầu của bạn đã được gửi. Chuyên viên Kế Toán SME sẽ liên hệ
                  với bạn trong thời gian sớm nhất.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="btn-light mt-6 border border-surface-line"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Họ và tên" required>
                    <input
                      required
                      type="text"
                      placeholder="Nguyễn Văn A"
                      className="form-input"
                    />
                  </Field>
                  <Field label="Số điện thoại" required>
                    <input
                      required
                      type="tel"
                      placeholder="0901 234 567"
                      className="form-input"
                    />
                  </Field>
                </div>
                <Field label="Email">
                  <input type="email" placeholder="email@congty.vn" className="form-input" />
                </Field>
                <Field label="Dịch vụ quan tâm">
                  <select className="form-input" defaultValue="">
                    <option value="" disabled>
                      Chọn dịch vụ
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Nội dung cần tư vấn">
                  <textarea
                    rows={4}
                    placeholder="Mô tả ngắn gọn nhu cầu của doanh nghiệp bạn..."
                    className="form-input resize-none"
                  />
                </Field>
                <button type="submit" className="btn-primary w-full justify-center">
                  Gửi Yêu Cầu Tư Vấn
                  <span className="btn-chip bg-white/20">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      {children}
    </label>
  );
}
