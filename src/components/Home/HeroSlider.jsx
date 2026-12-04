
import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
    ChevronLeft,
    ChevronRight,
    Pause,
    Play,
    ArrowRight,
} from "lucide-react";

const SLIDES = [
    {
        id: "laptops",
        eyebrow: "NEW COLLECTION",
        title: "Powerful laptops for work & play",
        text: "MacBook, Dell, HP, Asus and more.",
        cta: "Explore Laptops",
        to: "/products?category=laptop",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1400&auto=format&fit=crop",
    },
    {
        id: "phones",
        eyebrow: "SMARTPHONES",
        title: "Find your next phone",
        text: "Explore the latest smartphones with amazing features.",
        cta: "Explore Phones",
        to: "/products?category=phone",
        image: "https://images.unsplash.com/photo-1592286927505-1def25115558?q=80&w=1400&auto=format&fit=crop",
    },
    {
        id: "audio",
        eyebrow: "PREMIUM AUDIO",
        title: "Experience sound differently",
        text: "Wireless, noise cancelling and more.",
        cta: "Explore Headphones",
        to: "/products?category=headphones",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1400&auto=format&fit=crop",
    },
];

const PROMOS = [
    {
        title: "Smartwatch",
        text: "Track your day in style",
        to: "/products?category=smartwatch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=700&auto=format&fit=crop",
    },
    {
        title: "Tablet",
        text: "Big screen, light weight",
        to: "/products?category=tablet",
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?q=80&w=700&auto=format&fit=crop",
    },
];

const AUTOPLAY_MS = 5000;

export default function HeroSlider() {
    const [index, setIndex] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);

    const [userPaused, setUserPaused] = useState(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    );

    const paused = hovered || focused || userPaused;

    const go = (i) => {
        setIndex((i + SLIDES.length) % SLIDES.length);
    };

    useEffect(() => {
        if (paused) return;

        const timer = setInterval(() => {
            setIndex((current) => (current + 1) % SLIDES.length);
        }, AUTOPLAY_MS);

        return () => clearInterval(timer);
    }, [paused]);

    return (
        <section
            aria-label="Featured offers"
            className="mx-auto w-full max-w-[1440px] px-4 pt-6"
        >
            <div className="grid gap-3 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_340px]">

                {/* Main Hero Slider */}
                <div
                    className="relative h-[280px] overflow-hidden bg-gray-900 sm:h-[360px] lg:h-[430px]"
                    aria-roledescription="carousel"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                            setFocused(false);
                        }
                    }}
                >
                    {SLIDES.map((slide, i) => {
                        const active = i === index;

                        return (
                            <div
                                key={slide.id}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${i + 1} of ${SLIDES.length}`}
                                aria-hidden={!active}
                                className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${active
                                    ? "opacity-100"
                                    : "pointer-events-none opacity-0"
                                    }`}
                            >
                                <img
                                    src={slide.image}
                                    alt=""
                                    loading={i === 0 ? "eager" : "lazy"}
                                    className="h-full w-full object-cover"
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

                                {/* Slide Content */}
                                <div className="absolute inset-0 flex max-w-2xl flex-col items-start justify-center p-6 sm:p-10 lg:p-14">

                                    <span className="mb-3 border-l-[3px] border-orange-500 pl-3 text-xs font-bold tracking-[0.2em] text-orange-400 sm:text-sm">
                                        {slide.eyebrow}
                                    </span>

                                    <h2 className="max-w-xl text-2xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                                        {slide.title}
                                    </h2>

                                    <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-200 sm:text-base">
                                        {slide.text}
                                    </p>

                                    <Link
                                        to={slide.to}
                                        tabIndex={active ? 0 : -1}
                                        className="mt-6 inline-flex items-center gap-3 bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                                    >
                                        {slide.cta}
                                        <ArrowRight size={17} />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}

                    {/* Previous Button */}
                    <button
                        type="button"
                        onClick={() => go(index - 1)}
                        aria-label="Previous slide"
                        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-orange-600 sm:left-5"
                    >
                        <ChevronLeft size={22} />
                    </button>

                    {/* Next Button */}
                    <button
                        type="button"
                        onClick={() => go(index + 1)}
                        aria-label="Next slide"
                        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-orange-600 sm:right-5"
                    >
                        <ChevronRight size={22} />
                    </button>

                    {/* Slider Dots */}
                    <div className="absolute bottom-5 left-6 flex items-center gap-2 sm:left-10 lg:left-14">
                        {SLIDES.map((slide, i) => (
                            <button
                                key={slide.id}
                                type="button"
                                onClick={() => go(i)}
                                aria-label={`Go to slide ${i + 1}`}
                                aria-current={i === index}
                                className={`h-1.5 transition-all duration-300 ${i === index
                                    ? "w-9 bg-orange-500"
                                    : "w-3 bg-white/60 hover:bg-white"
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Pause / Play */}
                    <button
                        type="button"
                        onClick={() => setUserPaused((v) => !v)}
                        aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                        className="absolute bottom-3 right-4 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-orange-600"
                    >
                        {userPaused ? <Play size={15} /> : <Pause size={15} />}
                    </button>
                </div>

                {/* Side Promotional Banners */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">

                    {PROMOS.map((promo) => (
                        <Link
                            key={promo.title}
                            to={promo.to}
                            className="group relative h-[150px] overflow-hidden bg-gray-900 sm:h-[190px] lg:h-[208px] xl:h-[208px]"
                        >
                            <img
                                src={promo.image}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Promo Content */}
                            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                                <h3 className="text-lg font-bold text-white sm:text-xl">
                                    {promo.title}
                                </h3>

                                <p className="mt-1 text-xs text-gray-200 sm:text-sm">
                                    {promo.text}
                                </p>

                                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-orange-400 transition-all group-hover:gap-3">
                                    Explore
                                    <ArrowRight size={14} />
                                </span>
                            </div>
                        </Link>
                    ))}

                </div>
            </div>
        </section>
    );
}
