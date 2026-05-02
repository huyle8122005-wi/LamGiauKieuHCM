"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import episodesData from "@/data/episodes.json";

export default function EpisodesPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-6 uppercase tracking-tight">
            5 Tập <span className="italic text-primary font-light">Trọng Tâm</span>
          </h1>
          <div className="h-[2px] w-32 bg-accent mx-auto"></div>
        </motion.div>

        <div className="space-y-12">
          {episodesData.map((ep, idx) => (
            <motion.div
              key={ep.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Link href={`/episodes/${ep.id}`} className="group block">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border border-border bg-background p-8 lg:p-12 transition-colors duration-500 hover:bg-muted/50">
                  <div className="md:col-span-3 flex flex-col justify-between">
                    <span className="font-serif text-6xl md:text-8xl font-bold text-muted opacity-40 group-hover:text-primary transition-colors">
                      0{idx + 1}
                    </span>
                    <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-secondary mt-8 md:mt-0 font-bold">
                      {ep.concept}
                    </h4>
                  </div>
                  
                  <div className="md:col-span-9 flex flex-col justify-center">
                    <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-6 group-hover:text-primary transition-colors">
                      {ep.title}
                    </h3>
                    
                    <p className="font-sans text-muted-foreground text-lg mb-8 line-clamp-3">
                      {ep.strategy}
                    </p>
                    
                    <div className="inline-flex items-center text-accent group-hover:text-primary transition-colors">
                      <span className="font-sans text-sm uppercase tracking-widest font-bold mr-3 border-b border-transparent group-hover:border-primary pb-1">
                        Xem phân tích chi tiết
                      </span>
                      <ArrowRight size={18} className="transform group-hover:translate-x-4 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
