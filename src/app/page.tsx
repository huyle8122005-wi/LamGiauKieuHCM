"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import EpisodeCard from "@/components/EpisodeCard";
import episodesData from "@/data/episodes.json";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Massive Typographic Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Typography */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
          <h1 className="font-serif text-[15vw] leading-none whitespace-nowrap text-foreground font-black uppercase tracking-tighter">
            LÀM GIÀU
          </h1>
        </div>
        
        {/* Asymmetric Content */}
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          <motion.div 
            className="md:col-span-7"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-serif text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] font-bold text-primary mb-6">
              LÀM GIÀU <br />
              <span className="text-foreground italic font-light">KIỂU</span> <br />
              CỤ HỒ
            </h1>
            <p className="font-sans text-lg md:text-xl text-muted-foreground max-w-md border-l-2 border-accent pl-4">
              Tư duy – Chiến lược – Bài học quản trị từ lịch sử. Giải mã khái niệm "giàu" qua lăng kính giá trị, hệ thống và tư tưởng vượt thời đại.
            </p>
            
            <div className="mt-12">
              <Link 
                href="#episodes"
                className="inline-flex items-center justify-center border border-primary bg-primary text-primary-foreground px-8 py-4 font-sans uppercase tracking-widest text-sm hover:bg-transparent hover:text-primary transition-colors duration-300"
              >
                Khám phá chiến lược
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="md:col-span-5 relative h-[500px] hidden md:block"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-secondary/10 translate-x-4 translate-y-4"></div>
            <div className="relative h-full w-full border border-border overflow-hidden">
              <Image 
                src="/images/119322_chu_tich_ho_chi_minh_doc_tuyen_ngon_doc_lap_anh_t_l_05340013.jpg"
                alt="Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5 Episodes - Staggered Layout */}
      <section id="episodes" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="mb-16 md:w-1/2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">5 Nguyên lý cốt lõi</h2>
            <div className="h-1 w-24 bg-accent"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {episodesData.map((ep, idx) => (
              <div 
                key={ep.id} 
                className={`
                  ${idx === 1 ? 'md:mt-12' : ''} 
                  ${idx === 2 ? 'md:mt-24' : ''}
                  ${idx === 4 ? 'md:col-span-2 lg:col-span-1 lg:mt-12' : ''}
                `}
              >
                <EpisodeCard 
                  id={ep.id}
                  title={ep.title}
                  concept={ep.concept}
                  index={idx}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
