"use client";

import { RESTORE_BANNER_MS, RESTORE_URL } from "@/app/lib/constants";
import Pixel from "../../Common/modules/Pixel";
import useRestoreBanner from "../hooks/useRestoreBanner";

export default function RestoreBanner({ dict }: { dict: any }) {
  const { open, running, close } = useRestoreBanner();
  if (!open) return null;

  return (
    <div className="flex fixed top-0 left-0 w-full z-[200] flex-col bg-[#06040e] border-b-2 border-[#cfc6ff] shadow-[0_0_24px_rgba(150,120,255,0.55)] overflow-hidden">
      <div className="flex absolute inset-0 w-full h-full pointer-events-none bg-[radial-gradient(ellipse_at_50%_40%,#2a1f5c_0%,#100b26_55%,#030208_100%)]"></div>
      <div className="flex relative w-full flex-row items-center justify-between gap-3 px-3 sm:px-5 py-2 font-nerd uppercase text-xs sm:text-sm text-[#ece8ff] [text-shadow:0_0_1px_#ffffff,0_0_6px_rgba(190,170,255,0.95),0_0_18px_rgba(150,120,255,0.7)]">
        <a
          href={RESTORE_URL}
          target="_blank"
          rel="noreferrer"
          className="flex relative flex-1 flex-row flex-wrap items-center gap-x-3 gap-y-1 cursor-pointer"
        >
          <div
            aria-label={dict?.common?.restoreBanner}
            className="block relative font-dos text-lg sm:text-2xl leading-none tracking-wide"
          >
            <Pixel text={dict?.common?.restoreBanner} />
          </div>
          <div className="flex relative px-2 leading-none text-base sm:text-xl bg-[#ece8ff] text-[#0b0620] [text-shadow:none] shadow-[0_0_16px_rgba(190,170,255,0.95)]">
            <span className="flex relative rtl:-scale-x-100">→</span>
          </div>
        </a>
        <button
          onClick={close}
          aria-label={dict?.common?.restoreClose}
          className="flex relative shrink-0 px-1 cursor-pointer text-[#e8ff0b] [text-shadow:0_0_8px_rgba(232,255,11,0.7)]"
        >
          [x]
        </button>
      </div>
      <div className="flex relative w-full h-0.5 bg-[#1b1538]">
        <div
          className="flex relative h-full bg-[#cfc6ff] shadow-[0_0_8px_rgba(190,170,255,0.9)]"
          style={{
            width: running ? "0%" : "100%",
            transition: `width ${RESTORE_BANNER_MS}ms linear`,
          }}
        ></div>
      </div>
      <div className="flex absolute inset-0 w-full h-full pointer-events-none bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0)_0px,rgba(0,0,0,0)_2px,rgba(0,0,0,0.42)_3px)]"></div>
    </div>
  );
}
