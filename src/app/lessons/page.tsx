"use client";
import { motion } from "framer-motion";
import { User, Briefcase, TrendingUp } from "lucide-react";

export default function LessonsPage() {
  const categories = [
    {
      id: "tu-duy-ca-nhan",
      title: "Tư duy cá nhân",
      icon: <User className="w-8 h-8 text-accent" />,
      lessons: [
        "Xác định rõ 'Why' (mục đích sống) trước khi thiết lập mục tiêu.",
        "Rèn luyện trí tuệ cảm xúc (EQ) và khả năng thấu cảm.",
        "Dĩ bất biến ứng vạn biến: Kiên định với giá trị cốt lõi nhưng linh hoạt cách thức."
      ]
    },
    {
      id: "quan-tri-doanh-nghiep",
      title: "Quản trị doanh nghiệp",
      icon: <Briefcase className="w-8 h-8 text-secondary" />,
      lessons: [
        "Xây dựng văn hóa doanh nghiệp dựa trên sự thấu cảm thay vì kỷ luật cứng nhắc.",
        "Lấy thế thắng lực: Tập trung vào chiến lược ngách thay vì đối đầu trực diện khi nguồn lực yếu.",
        "Quản trị rủi ro bằng sự linh hoạt, sẵn sàng Pivot khi môi trường thay đổi."
      ]
    },
    {
      id: "phat-trien-su-nghiep",
      title: "Phát triển sự nghiệp",
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      lessons: [
        "Think Global, Act Local: Cập nhật kiến thức toàn cầu nhưng áp dụng phù hợp với thực tiễn bản địa.",
        "Chớp thời cơ (Timing): Năng lực nhận diện và nắm bắt cơ hội quan trọng hơn nguồn lực sẵn có.",
        "Xây dựng liên minh và mở rộng mạng lưới quan hệ bằng chiến thuật 'Vị thế đồng minh'."
      ]
    }
  ];

  return (
    <div className="min-h-screen py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-6">
            Bài Học <span className="italic text-secondary font-light">Thực Tế</span>
          </h1>
          <p className="font-sans text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Tổng hợp các insight rút ra từ series để ứng dụng vào công việc và cuộc sống.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="border border-border bg-muted/20 p-8 hover:bg-muted/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
                <h2 className="font-serif text-2xl text-primary font-bold">{category.title}</h2>
                {category.icon}
              </div>
              
              <ul className="space-y-6">
                {category.lessons.map((lesson, index) => (
                  <li key={index} className="flex items-start gap-4 font-sans text-foreground/80 leading-relaxed">
                    <span className="font-bold text-accent font-serif text-xl shrink-0 mt-[-2px]">
                      {index + 1}.
                    </span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
