import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Target, Lightbulb } from "lucide-react";
import episodesData from "@/data/episodes.json";

export function generateStaticParams() {
  return episodesData.map((ep) => ({
    id: ep.id,
  }));
}

export default async function EpisodeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const episode = episodesData.find((ep) => ep.id === id);

  if (!episode) {
    notFound();
  }

  return (
    <article className="min-h-screen py-12 md:py-24">
      <div className="max-w-4xl mx-auto px-6">
        <Link 
          href="/episodes" 
          className="inline-flex items-center text-sm uppercase tracking-widest font-sans font-bold text-muted-foreground hover:text-primary transition-colors mb-16"
        >
          <ArrowLeft size={16} className="mr-2" /> Quay lại danh sách
        </Link>

        <header className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-serif text-5xl font-bold text-accent">0{episode.id}</span>
            <div className="h-[1px] flex-grow bg-border"></div>
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-bold px-4 py-1 border border-border">
              {episode.concept}
            </span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl text-foreground leading-tight">
            {episode.title}
          </h1>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none font-sans text-foreground/90">
          {/* Phân tích chiến lược */}
          <section className="mb-16 relative">
            <div className="absolute -left-6 top-0 bottom-0 w-1 bg-accent"></div>
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="text-accent" />
              <h2 className="font-serif text-3xl m-0 text-primary">Phân tích chiến lược</h2>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground italic pl-4 border-l border-border">
              {episode.strategy}
            </p>
          </section>

          {/* Bài học quản trị */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <Target className="text-secondary" />
              <h2 className="font-serif text-3xl m-0 text-primary">Bài học quản trị</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {episode.lessons.map((lesson, idx) => {
                const [title, content] = lesson.split(': ');
                return (
                  <div key={idx} className="bg-muted/30 p-8 border border-border">
                    <h3 className="font-sans text-lg font-bold text-secondary mb-4 uppercase tracking-wider">
                      {title}
                    </h3>
                    <p className="m-0 leading-relaxed text-foreground/80">
                      {content || lesson}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Ứng dụng thực tế */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="text-primary" />
              <h2 className="font-serif text-3xl m-0 text-primary">Ứng dụng thực tế</h2>
            </div>
            <div className="bg-primary text-primary-foreground p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Lightbulb size={120} />
              </div>
              <ul className="space-y-4 font-sans relative z-10 m-0">
                <li className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-none bg-accent shrink-0"></div>
                  <span>Chuyển hóa lý thuyết thành hành động cụ thể trong việc xây dựng văn hóa doanh nghiệp.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-none bg-accent shrink-0"></div>
                  <span>Áp dụng tư duy "{episode.concept}" vào chiến lược kinh doanh quý tới.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-none bg-accent shrink-0"></div>
                  <span>Sử dụng các bài học này làm tài liệu đào tạo nội bộ cho đội ngũ quản lý cấp trung.</span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
