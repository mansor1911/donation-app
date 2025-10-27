
import heroBg from "../../assets/img/hero/pexels-mikhail-nilov-7475422.jpg";

export default function Hero() {
    return (
      <section
        id="home"
        className="relative isolate overflow-hidden bg-black text-white"
      >
        <div className="absolute inset-0 -z-10">

          <img
            src={heroBg}
            alt="helping hands background"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/90 via-black/75 to-black/60" />
        </div>
  
        <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 py-20 lg:py-28">
          <p className="text-sm uppercase tracking-widest text-white/60">
            Make a Difference Today
          </p>
  
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            Your Kindness <span className="text-[#F97316]">Changes</span> Lives
          </h1>
  
          <p className="mt-4 max-w-2xl text-lg text-white/70">
            Support meaningful causes and help people in need. Every donation
            counts and creates real impact.
          </p>
  
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#donate"
              className="rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#fb923c] active:scale-[.98]"
            >
              Donate Now
            </a>
            <a
              href="#causes"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
            >
              Explore Causes
            </a>
          </div>
        </div>
      </section>
    );
  }
  