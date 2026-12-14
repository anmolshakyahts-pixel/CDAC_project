import { useEffect, useState } from "react";
import loginPlaneImg from "../assets/login-plane.jpeg";
import registerPlaneImg from "../assets/register-plane.jpeg";

const SLIDES = [
  {
    id: "login",
    image: loginPlaneImg,
    title: "Fly Higher With Skyline",
    subtitle: "Manage bookings, web check-in & frequent flyer rewards.",
  },
  {
    id: "register",
    image: registerPlaneImg,
    title: "Join Skyline Airways",
    subtitle: "Create your passenger account for faster reservations.",
  },
];

export default function AuthSliderPanel({ resetKey }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [resetKey]);

  const total = SLIDES.length;
  const activeSlide = SLIDES[slideIndex % total];

  const prevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % total);
  };

  return (
    <div className="auth-slider-panel">
      <img
        src={activeSlide.image}
        alt={activeSlide.title}
        className="auth-slider-img"
      />
      <div className="auth-slider-overlay" />
      <div className="auth-slider-caption">
        <h4>{activeSlide.title}</h4>
        <p>{activeSlide.subtitle}</p>
      </div>

      <button
        type="button"
        className="slider-arrow prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        className="slider-arrow next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="slider-dots">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`slider-dot ${i === slideIndex ? "active" : ""}`}
            onClick={() => setSlideIndex(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
