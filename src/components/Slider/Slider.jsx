import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Slider.css";

export default function Slider({ slides }) {

  return (
    <Swiper
      modules={[Navigation]}
      navigation
      loop
      className="hero-swiper"
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <a href={slide.link}>
            <img
              src={slide.img}
              alt={`slide-${i}`}
            />
          </a>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}