import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const screenshots = [
    "/screenshots/showcase_1.png",
    "/screenshots/showcase_2.png",
    "/screenshots/showcase_3.png",
    "/screenshots/showcase_4.png",
    "/screenshots/showcase_5.png",
    "/screenshots/showcase_6.png",
    "/screenshots/showcase_7.png",
    "/screenshots/showcase_8.png",
];

const Showcase = () => {
    return (
        <section id="showcase" className="py-24 bg-slate-50 dark:bg-slate-950 overflow-hidden relative transition-colors duration-300">
            <div className="container mx-auto px-4 mb-16 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-600">
                    App Showcase
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg">Swipe through to explore the interface.</p>
            </div>

            <div className="relative w-full max-w-6xl mx-auto px-4">
                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    coverflowEffect={{
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={true}
                    modules={[EffectCoverflow, Pagination, Autoplay]}
                    className="mySwiper !pb-12"
                >
                    {screenshots.map((src, index) => (
                        <SwiperSlide key={index} className="!w-64 !h-[500px] sm:!w-72 sm:!h-[580px]">
                            <div className="w-full h-full rounded-2xl overflow-hidden border-4 border-slate-200 dark:border-slate-800 shadow-2xl relative bg-white dark:bg-slate-900">
                                <img
                                    src={src}
                                    alt={`Screenshot ${index + 1}`}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[100px] rounded-full -z-10 pointer-events-none" />
            </div>
        </section>
    );
};

export default Showcase;
