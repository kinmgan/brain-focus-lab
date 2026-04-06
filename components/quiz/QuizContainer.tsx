"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { quizQuestions } from "./QuizData";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Brain, Mail, ArrowRight, CheckCircle } from "lucide-react";

type QuizState = "question" | "loading" | "email" | "success";

export default function QuizContainer() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizState, setQuizState] = useState<QuizState>("question");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleAnswer = useCallback((value: number) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setQuizState("loading");
      setTimeout(() => {
        setQuizState("email");
      }, 2000);
    }
  }, [answers, currentQuestion]);

  const calculateScore = useCallback(() => {
    return answers.reduce((sum, val) => sum + val, 0);
  }, [answers]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Vui lòng nhập email hợp lệ");
      return;
    }

    setIsSubmitting(true);

    try {
      const score = calculateScore();
      
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          score,
          answers,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setQuizState("success");
      } else {
        setError(data.message || "Có lỗi xảy ra, vui lòng thử lại");
      }
    } catch (err) {
      setError("Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {quizState === "question" && (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl"
          >
            <div className="mb-8">
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>Câu {currentQuestion + 1}/{quizQuestions.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-slate-700" />
            </div>

            <motion.h3
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="text-xl md:text-2xl font-semibold text-white mb-8 leading-relaxed"
            >
              {quizQuestions[currentQuestion].text}
            </motion.h3>

            <div className="space-y-3">
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <motion.button
                  key={option.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.1 }}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full text-left p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 
                           border border-slate-700 hover:border-cyan-500/50 transition-all duration-200
                           group hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-700 group-hover:bg-cyan-500/20 
                                  flex items-center justify-center transition-colors">
                      <span className="text-sm font-medium text-slate-400 group-hover:text-cyan-400">
                        {String.fromCharCode(65 + index)}
                      </span>
                    </div>
                    <span className="text-slate-200 group-hover:text-white transition-colors">
                      {option.label}
                    </span>
                    <ArrowRight className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 
                                         text-cyan-400 transition-all transform group-hover:translate-x-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {quizState === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 shadow-2xl text-center"
          >
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
              <Brain className="w-20 h-20 text-cyan-400 mx-auto relative" style={{ animation: "bounce 1s infinite" }} />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">
              Đang phân tích dữ liệu...
            </h3>
            <p className="text-slate-400">
              Hệ thống đang đánh giá mức độ tập trung của bạn
            </p>
            <div className="mt-8 flex justify-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-500" style={{ animation: "bounce 0.6s infinite" }} />
              <div className="w-3 h-3 rounded-full bg-cyan-500" style={{ animation: "bounce 0.6s infinite 0.15s" }} />
              <div className="w-3 h-3 rounded-full bg-cyan-500" style={{ animation: "bounce 0.6s infinite 0.3s" }} />
            </div>
          </motion.div>
        )}

        {quizState === "email" && (
          <motion.div
            key="email"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                Phân tích hoàn tất!
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Hệ thống đã phân tích xong dữ liệu của bạn. Có những dấu hiệu đáng chú ý 
                về mức độ tập trung hiện tại. Hãy nhập Email để nhận ngay báo cáo kết quả 
                chi tiết và kích hoạt chuỗi bài học 7 ngày thiết lập lại sự tập trung.
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  type="email"
                  placeholder="Nhập email của bạn"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 py-6 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500
                           focus:border-cyan-500 focus:ring-cyan-500/20 rounded-xl"
                  disabled={isSubmitting}
                />
              </div>
              
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm text-center"
                >
                  {error}
                </motion.p>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 
                         hover:to-blue-700 text-white font-semibold rounded-xl transition-all
                         disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Đang xử lý...
                  </>
                ) : (
                  <>
                    Nhận Kết Quả
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </form>

            <p className="text-xs text-slate-500 text-center mt-6">
              Bằng cách đăng ký, bạn đồng ý nhận chuỗi bài học 7 ngày và các nội dung tâm lý học hành vi.
              Chúng tôi cam kết bảo mật thông tin của bạn.
            </p>
          </motion.div>
        )}

        {quizState === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">
              Đăng ký thành công!
            </h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Cảm ơn bạn đã tham gia. Bài học đầu tiên đã được gửi đến email của bạn. 
              Hãy kiểm tra hộp thư (và thư mục spam nếu cần) để bắt đầu hành trình 
              thiết lập lại sự tập trung.
            </p>
            <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
              <p className="text-sm text-slate-400 mb-2">Email đã đăng ký:</p>
              <p className="text-white font-medium">{email}</p>
            </div>
            <p className="text-sm text-slate-500">
              Chuỗi bài học 7 ngày sẽ được gửi vào 8:00 sáng mỗi ngày.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
