"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface EpisodeProps {
  id: string;
  title: string;
  concept: string;
  index: number;
}

export default function EpisodeCard({ id, title, concept, index }: EpisodeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/episodes/${id}`} className="group block h-full">
        <div className="relative border border-border bg-background p-8 h-full flex flex-col transition-colors duration-500 hover:bg-primary hover:border-primary">
          <div className="absolute top-0 right-0 p-4 font-serif text-5xl font-bold text-muted opacity-30 group-hover:text-primary-foreground/20 transition-colors">
            0{index + 1}
          </div>
          
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-secondary mb-4 group-hover:text-secondary-foreground/80 transition-colors">
            {concept}
          </h4>
          
          <h3 className="font-serif text-2xl text-foreground mb-12 pr-8 group-hover:text-primary-foreground transition-colors flex-grow">
            {title}
          </h3>
          
          <div className="flex items-center text-accent group-hover:text-primary-foreground transition-colors mt-auto">
            <span className="font-sans text-sm uppercase tracking-wider font-semibold mr-2">
              Phân tích chiến lược
            </span>
            <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform duration-300" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
