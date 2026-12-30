
import Image from "next/image";

export default function Loading() {
  return (
    <section
      role="status"
      aria-live="polite"
      className="flex min-h-[65vh] items-center justify-center bg-background px-6 py-20"
    >

      <div className="flex flex-col items-center text-center">

        <div className="relative flex h-32 w-32 items-center justify-center">

          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-4 border-primary/10"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary border-r-primary/30 motion-reduce:animate-none"
          />

          <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-white p-2 shadow-card">

            <Image
              src="/images/brand/logo.png"
              alt=""
              fill
              unoptimized
              sizes="80px"
              className="object-contain p-2"
            />

          </div>

        </div>

        <h2 className="mt-7 font-heading text-2xl font-extrabold text-heading">
          New Life
        </h2>

        <p className="mt-3 text-sm text-body-text">
          Preparing your experience...
        </p>

        <div
          aria-hidden="true"
          className="mt-6 flex items-center gap-2"
        >

          {[0, 1, 2].map((index) => (

            <span
              key={index}
              className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary motion-reduce:animate-none"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            />

          ))}

        </div>

      </div>

    </section>
  );
}
