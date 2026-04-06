import QuizContainer from "@/components/quiz/QuizContainer";
import { Brain, Sparkles, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Brain Focus Lab</span>
          </div>
          
          <nav className="hidden sm:flex items-center gap-6">
            <a href="#about" className="text-slate-400 hover:text-white transition-colors text-sm">
              Về chúng tôi
            </a>
            <a href="#method" className="text-slate-400 hover:text-white transition-colors text-sm">
              Phương pháp
            </a>
            <a href="#quiz" className="text-slate-400 hover:text-white transition-colors text-sm">
              Đánh giá
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-300">Dựa trên nghiên cứu tâm lý học hành vi</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Bạn có đang bị{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Sương mù trí não?
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Hơn 73% ngườii làm việc trí óc đang trải qua tình trạng kiệt sức tâm lý 
              mà không nhận ra. Làm bài đánh giá 5 câu hỏi để khám phá mức độ tập trung 
              của bạn và nhận chuỗi bài học 7 ngày thiết lập lại sự tập trung.
            </p>
          </div>

          {/* Quiz Container */}
          <div id="quiz">
            <QuizContainer />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="method" className="relative z-10 px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Phương pháp khoa học
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Chuỗi bài học được thiết kế dựa trên các nghiên cứu tâm lý học hành vi 
              đã được kiểm chứng
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "Dựa trên khoa học",
                description: "Nội dung được xây dựng từ các thang đo tâm lý học chuẩn như MBI và PSS",
              },
              {
                icon: Zap,
                title: "Micro-actions",
                description: "Mỗi bài học đi kèm hành động nhỏ có thể thực hiện ngay lập tức",
              },
              {
                icon: Shield,
                title: "Bảo mật thông tin",
                description: "Email và dữ liệu của bạn được bảo vệ, không chia sẻ với bên thứ ba",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              Về Brain Focus Lab
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Brain Focus Lab là dự án giáo dục tâm lý học hành vi, giúp ngườii làm việc 
              trí óc khôi phục và duy trì sự tập trung thông qua các phương pháp đã được 
              khoa học chứng minh. Chúng tôi tin rằng ai cũng có thể xây dựng thói quen tốt 
              và đạt được hiệu suất cao nhất khi hiểu đúng về cách não bộ hoạt động.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="px-4 py-2 rounded-full bg-slate-800 text-slate-300">
                7 bài học
              </div>
              <div className="px-4 py-2 rounded-full bg-slate-800 text-slate-300">
                Dựa trên nghiên cứu
              </div>
              <div className="px-4 py-2 rounded-full bg-slate-800 text-slate-300">
                Miễn phí 100%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-4 sm:px-6 lg:px-8 py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-slate-400">© 2024 Brain Focus Lab</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Điều khoản sử dụng</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
