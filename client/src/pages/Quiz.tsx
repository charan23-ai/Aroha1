import { useState } from "react";
import { useSubmitDiagnostic } from "@/hooks/use-aroha";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const questions = [
  "I often feel overwhelmed by my daily tasks.",
  "I find it hard to stop worrying about things.",
  "I feel supported by my friends and family.",
  "I have trouble sleeping at night.",
  "I feel hopeful about my future."
];

export default function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const { mutate: submit, isPending, isSuccess } = useSubmitDiagnostic();

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);
    
    if (currentIndex < questions.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 200);
    } else {
      // Calculate mock results
      submit({
        stressLevel: Math.floor(Math.random() * 100),
        anxietyIndex: Math.floor(Math.random() * 100),
        moodStability: Math.floor(Math.random() * 100),
        insights: ["You seem resilient but tired.", "Consider more sleep."]
      });
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="space-y-6"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold">All Done!</h1>
          <p className="text-muted-foreground">Your personalized insights are ready.</p>
          <Link href="/dashboard">
            <Button size="lg" className="rounded-full w-full max-w-xs mt-8">
              Go to Dashboard
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Progress Bar */}
      <div className="h-2 bg-muted w-full fixed top-0 left-0 z-50">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-center px-8 py-12 relative z-10">
        <span className="text-xs uppercase tracking-widest text-muted-foreground mb-8">
          Question {currentIndex + 1} of {questions.length}
        </span>
        
        <AnimatePresence mode="wait">
          <motion.h2
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-2xl md:text-3xl font-bold leading-tight mb-12"
          >
            {questions[currentIndex]}
          </motion.h2>
        </AnimatePresence>

        <div className="space-y-3">
          {[
            { label: "Not at all", score: 1 },
            { label: "Rarely", score: 2 },
            { label: "Sometimes", score: 3 },
            { label: "Often", score: 4 },
            { label: "Always", score: 5 },
          ].map((option) => (
            <motion.button
              key={option.score}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(option.score)}
              className="w-full p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 text-left font-medium transition-colors flex justify-between items-center group"
            >
              {option.label}
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
