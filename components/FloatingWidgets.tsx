"use client";

import { useEffect, useRef, useState } from "react";

const ZALO_LINK = "https://zalo.me/0901234567"; // TODO: thay bằng số Zalo OA thật

type Msg = { from: "bot" | "user"; text: string };

const GREETING =
  "Xin chào 👋 Mình là trợ lý của Kế Toán SME. Mình có thể giúp gì cho doanh nghiệp của bạn? Bạn có thể hỏi về dịch vụ, bảng giá hoặc cách liên hệ nhé!";

const QUICK = ["Bảng giá dịch vụ", "Các dịch vụ kế toán", "Liên hệ tư vấn"];

function botReply(input: string): string {
  const t = input.toLowerCase();
  const has = (...k: string[]) => k.some((x) => t.includes(x));

  if (has("chào", "hi", "hello", "alo"))
    return "Chào bạn! Rất vui được hỗ trợ. Bạn đang quan tâm dịch vụ nào của Kế Toán SME ạ?";
  if (has("giá", "phí", "báo giá", "chi phí", "bao nhiêu"))
    return "Chi phí được tính linh hoạt theo khối lượng chứng từ và quy mô doanh nghiệp (gói Basic / Standard / Premium). Bạn để lại SĐT hoặc bấm “Tư vấn qua Zalo”, chuyên viên sẽ báo giá chi tiết miễn phí nhé!";
  if (has("thuế", "quyết toán", "kê khai"))
    return "Dịch vụ Kê khai & Quyết toán Thuế của SME xử lý trọn gói GTGT, TNCN, TNDN — nộp đúng hạn, đúng quy định, tránh rủi ro bị phạt. Bạn muốn được tư vấn cụ thể không ạ?";
  if (has("lương", "bhxh", "bảo hiểm", "nhân sự"))
    return "Dịch vụ Tiền lương & BHXH: tính lương hằng tháng, kê khai thuế TNCN và quản lý BHXH/BHYT/BHTN chính xác, bảo mật tuyệt đối. Bạn cần hỗ trợ cho bao nhiêu nhân viên ạ?";
  if (has("báo cáo", "bctc", "tài chính cuối năm", "cuối năm"))
    return "Dịch vụ Báo cáo Tài chính Cuối năm: rà soát sổ sách cả năm và lập bộ BCTC hoàn chỉnh + hồ sơ quyết toán thuế năm đúng chuẩn mực. Bạn đang cần cho năm tài chính nào?";
  if (has("trọn gói", "dịch vụ", "kế toán"))
    return "Kế Toán SME cung cấp 6 dịch vụ: (1) Kế toán trọn gói, (2) Kê khai & quyết toán thuế, (3) Tiền lương & BHXH, (4) BCTC cuối năm, (5) Tư vấn TC–KT–Thuế, (6) Kế toán theo yêu cầu. Bạn muốn tìm hiểu dịch vụ nào ạ?";
  if (has("liên hệ", "hotline", "sđt", "số điện thoại", "zalo", "tư vấn", "gặp"))
    return "Bạn có thể gọi Hotline 0901 234 567, nhắn Zalo, hoặc điền form liên hệ ở cuối trang. Chuyên viên SME sẽ phản hồi nhanh nhất có thể nhé!";
  return "Cảm ơn bạn đã quan tâm! Để được tư vấn chính xác nhất, bạn vui lòng để lại SĐT qua form liên hệ cuối trang hoặc bấm “Tư vấn qua Zalo”. Mình cũng có thể giúp về: dịch vụ, bảng giá, thuế, lương–BHXH, báo cáo tài chính.";
}

export default function FloatingWidgets() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [val, setVal] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setVal("");
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: botReply(q) }]);
    }, 450);
  };

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-28 right-5 z-[60] flex w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 sm:bottom-32">
          <div className="flex items-center gap-3 bg-navy px-4 py-3 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-heading font-bold">
              SME
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Trợ lý Kế Toán SME</div>
              <div className="flex items-center gap-1.5 text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-green-400" /> Đang trực tuyến
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Đóng"
              className="ml-auto text-white/70 hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="flex max-h-80 min-h-[16rem] flex-col gap-3 overflow-y-auto bg-surface-gray p-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                  m.from === "bot"
                    ? "self-start rounded-bl-sm bg-white text-slate2 shadow-sm"
                    : "self-end rounded-br-sm bg-brand text-white"
                }`}
              >
                {m.text}
              </div>
            ))}
            {msgs.length <= 1 && (
              <div className="mt-1 flex flex-wrap gap-2">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="rounded-full border border-brand/30 bg-white px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand/5"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(val);
            }}
            className="flex items-center gap-2 border-t border-surface-line bg-white p-3"
          >
            <input
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="Nhập câu hỏi của bạn..."
              className="w-full rounded-full bg-surface-gray px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-brand/20"
            />
            <button
              type="submit"
              aria-label="Gửi"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white hover:bg-brand-dark"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 11l18-8-8 18-2.5-7.5z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating buttons */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
        {/* Zalo */}
        <a
          href={ZALO_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 rounded-full bg-[#0068FF] py-2.5 pl-2.5 pr-4 text-white shadow-lg transition-transform hover:scale-105"
          aria-label="Tư vấn qua Zalo"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white">
            <span className="font-heading text-sm font-extrabold italic text-[#0068FF]">
              Za
            </span>
          </span>
          <span className="text-sm font-semibold">Tư vấn Zalo</span>
        </a>

        {/* Chat toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Mở chat tư vấn"
          className="relative grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-105"
        >
          {!open && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-4 w-4 rounded-full bg-green-500" />
            </span>
          )}
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path
                d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 3v-3H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
                fill="none"
              />
            )}
          </svg>
        </button>
      </div>
    </>
  );
}
