"use client";

import { useState } from "react";

export interface Friend {
  name: string;
  img: string;
}

interface Props {
  friend: Friend | null;
  onClose: () => void;
}

export default function EncouragementSheet({ friend, onClose }: Props) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!friend) return null;

  function handleSend() {
    if (!message.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setMessage("");
      onClose();
    }, 2000);
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center modal-overlay"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={() => { if (!sent) onClose(); }}
    >
      <div
        className="w-full max-w-[430px] sheet-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="rounded-t-[34px] px-[24px] pt-[10px] pb-[44px]"
          style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(16px)" }}
        >
          <div className="w-[40px] h-[4px] rounded-full bg-[#d9d9d9] mx-auto mb-[22px]" />

          {sent ? (
            <div className="py-[32px] flex flex-col items-center gap-[10px]">
              <span className="text-[52px]">🎉</span>
              <p className="text-[18px] font-semibold text-[#1a1a1a]">¡Ánimo enviado!</p>
              <p className="text-[14px] text-[#727272] text-center">
                {friend.name} lo va a agradecer 💪
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-[14px] mb-[20px]">
                <div
                  className="w-[52px] h-[52px] rounded-[18px] overflow-hidden shrink-0"
                  style={{ background: "rgba(120,120,128,0.16)" }}
                >
                  <img src={friend.img} alt={friend.name} className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="text-[16px] font-semibold text-[#1a1a1a]">{friend.name}</p>
                  <p className="text-[12px] text-[#727272]">Enviale un mensaje de aliento</p>
                </div>
              </div>

              <textarea
                placeholder="Escribile un mensaje de aliento..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full px-[16px] py-[13px] rounded-[16px] bg-white border border-[#e0e0e0] text-[14px] text-[#1a1a1a] outline-none focus:border-[#5e4696] transition-colors resize-none"
              />

              <button
                onClick={handleSend}
                disabled={!message.trim()}
                className="mt-[16px] w-full py-[14px] rounded-[20px] text-[16px] font-semibold text-[#1a1a1a] disabled:opacity-40 cursor-pointer transition-opacity"
                style={{ background: "#fde598" }}
              >
                Enviar ánimos 💪
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
