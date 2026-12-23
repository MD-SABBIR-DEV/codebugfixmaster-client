"use client";
import { useRef } from "react";
import Script from "next/script";

export default function GoogleButton({ onCredential }) {
  const ref = useRef(null);

  function init() {
    window.google.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      callback: ({ credential }) => onCredential(credential),
    });
    window.google.accounts.id.renderButton(ref.current, {
      size: "large",
      width: 300,
    });
  }

  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" onReady={init} />
      <div ref={ref} className="flex justify-center" />
    </>
  );
}
