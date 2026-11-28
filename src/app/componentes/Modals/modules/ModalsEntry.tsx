"use client";

import { ModalContext } from "@/app/providers";
import { useContext } from "react";
import BookMessage from "./BookMessage";
import ImageLarge from "./ImageLarge";
import FullScreenVideo from "./FullScreenVideo";
import RestoreBanner from "./RestoreBanner";

export default function ModalsEntry({dict}: {dict: any}) {
  const context = useContext(ModalContext);
  return (
    <>
      <RestoreBanner dict={dict} />
      {context?.fullScreenVideo?.open && <FullScreenVideo />}
      {context?.imageViewer && <ImageLarge />}
      {context?.bookMessage?.open && <BookMessage dict={dict} />}
    </>
  );
}
