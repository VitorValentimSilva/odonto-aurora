"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";

/**
 * The form (react-hook-form + zod + Select) is loaded only when the section
 * gets close to the viewport, keeping the page's initial JavaScript small.
 */
const BookingForm = dynamic(
  () => import("./booking-form").then((mod) => mod.BookingForm),
  {
    ssr: false,
    loading: () => <FormSkeleton />,
  },
);

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {["sm:col-span-2", "", "", "sm:col-span-2", "sm:col-span-2"].map(
        (span, i) => (
          <div key={i} className={`flex flex-col gap-2 ${span}`}>
            <Skeleton className="h-3.5 w-28 rounded bg-muted" />

            <Skeleton
              className={`rounded-xl bg-muted ${i === 4 ? "h-28" : "h-12"}`}
            />
          </div>
        ),
      )}

      <Skeleton className="h-12 rounded-full bg-muted sm:col-span-2" />
    </div>
  );
}

export function LazyBookingForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;

    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);

          io.disconnect();
        }
      },
      {
        rootMargin: "800px 0px",
      },
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  return <div ref={ref}>{visible ? <BookingForm /> : <FormSkeleton />}</div>;
}
