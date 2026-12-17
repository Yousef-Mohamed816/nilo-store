
import { useEffect, useState } from "react";
import ShopByCategory from "../components/CategorySections";

const slides = [
  {
    image: "/banner_Hero1.jpg",
    title: "عالم اللعب يبدأ من هنا",
    description:
      "أجهزة ألعاب وإكسسوارات تخليك تعيش كل جولة بحماس. اختار جهازك وابدأ المغامرة.",
    cta: "ابدأ التسوق",
  },
  {
    image: "/banner_Hero2.jpg",
    title: "تقنية تليق بيومك",
    description:
      "منتجات مختارة بعناية تجمع بين الأداء القوي والتصميم الأنيق.",
    cta: "ابدأ التسوق",
  },
  {
    image: "/banner_Hero3.jpg",
    title: "كل اللي نفسك فيه في مكان واحد",
    description:
      "دوّر وقارن واختار براحتك، وخلي Nilo محطتك الأولى للتسوق.",
    cta: "ابدأ التسوق",
  },
];

function Home() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (i) => setIndex((i + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;

    const timer = setTimeout(
      () => setIndex((index + 1) % slides.length),
      5000
    );

    return () => clearTimeout(timer);
  }, [index, paused]);

  const arrow =
    "absolute top-32 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center md:top-1/2 rounded-full border border-emerald-900/20 text-2xl text-emerald-900 transition-colors hover:bg-emerald-800 hover:text-white";

  return (
    <main className="font-['Cairo',sans-serif]">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap');`}</style>

      {/* Slider */}
      <section
        dir="ltr"
        className="relative w-full overflow-hidden bg-[#f2f2f2] md:h-[calc(100vh-80px)] md:min-h-[480px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.image}
              inert={i !== index ? true : undefined}
              className="relative isolate w-full shrink-0 bg-[#f2f2f2] pb-20 md:h-full md:pb-0"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-64 w-full object-cover object-right md:absolute md:inset-0 md:h-full md:object-contain"
              />

              <div className="pointer-events-none absolute inset-0 bg-emerald-50 mix-blend-multiply" />

              <div
                dir="rtl"
                className="relative flex flex-col items-start justify-center px-6 pt-8 md:h-full md:w-1/2 md:px-24 md:pt-0"
              >
                <h1 className="text-3xl font-extrabold leading-snug text-emerald-950 md:text-4xl xl:text-6xl">
                  {slide.title}
                </h1>

                <p className="mt-4 max-w-md text-base leading-loose text-slate-600 xl:text-xl">
                  {slide.description}
                </p>

                <button className="mt-8 rounded-full bg-emerald-700 px-8 py-3 font-semibold text-white transition-colors hover:bg-emerald-800">
                  {slide.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => go(index - 1)}
          aria-label="السابق"
          className={`${arrow} left-6`}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={() => go(index + 1)}
          aria-label="التالي"
          className={`${arrow} right-6`}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="absolute inset-x-0 bottom-5 flex justify-center">
          <div className="flex gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                onClick={() => go(i)}
                aria-label={`الشريحة ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-9 bg-emerald-700"
                    : "w-2.5 bg-emerald-900/20"
                }`}
              />
            ))}
          </div>
        </div>
      </section>


      <ShopByCategory />
    </main>
  );
}

export default Home;
