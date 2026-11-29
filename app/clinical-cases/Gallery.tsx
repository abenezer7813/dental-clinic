"use client";
import T from "@/components/T";
import Img from "@/components/Img";
import { useRef, useState } from "react";

export default function Gallery({ items }: { items: string[][] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(items[0]);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <figure key={item[0]}>
            <button className="block w-full cursor-zoom-in" onClick={() => { setCurrent(item); dialog.current?.showModal(); }}>
              <Img src={`/images/${item[0]}.jpg`} alt={item[1]} loading="lazy" className="h-80 w-full object-contain" />
            </button>
            <figcaption className="mt-2 text-center"><T k={item[1]} /></figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} className="m-auto max-w-[95vw] bg-ink p-3 text-white backdrop:bg-black/80">
        <Img src={`/images/${current[0]}.jpg`} alt={current[1]} className="max-h-[80vh] w-auto" />
        <button className="mt-3 w-full py-2 text-gold"><T k={"Close"} /></button>
      </dialog>
    </>
  );
}
