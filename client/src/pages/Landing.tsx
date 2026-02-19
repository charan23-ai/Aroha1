import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import logo from "@assets/Simple_Typography_Business_Name_Logo_(1)_1771504980737.png";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-background overflow-hidden relative">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-md mx-auto px-6 pt-12 pb-20 relative z-10 flex flex-col min-h-screen">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="flex-1 flex flex-col items-center justify-center text-center space-y-8"
        >
          {/* Logo */}
          <motion.div variants={item} className="mb-4">
            <img src={logo} alt="Aroha Logo" className="h-16 w-auto mx-auto drop-shadow-sm" />
          </motion.div>

          {/* Headline */}
          <motion.div variants={item} className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
              A safe space for <span className="text-primary">your mind</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xs mx-auto">
              Track your mood, connect with peers, and find calm in the chaos.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div variants={item} className="grid grid-cols-1 gap-4 w-full pt-8">
            <div className="bg-white/60 dark:bg-card/40 backdrop-blur border border-white/50 dark:border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-sm">Daily Mood Check-ins</h3>
                <p className="text-xs text-muted-foreground">Understand your patterns</p>
              </div>
            </div>

            <div className="bg-white/60 dark:bg-card/40 backdrop-blur border border-white/50 dark:border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-sm">Peer Support</h3>
                <p className="text-xs text-muted-foreground">Anonymous community</p>
              </div>
            </div>

            <div className="bg-white/60 dark:bg-card/40 backdrop-blur border border-white/50 dark:border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-sm">Safe Space</h3>
                <p className="text-xs text-muted-foreground">Private, secure journaling</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-4 pt-12 w-full"
        >
          <a href="/api/login">
            <Button size="lg" className="w-full rounded-full h-14 text-lg font-medium shadow-lg shadow-primary/20 btn-bounce">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
          
          <div className="text-center">
            <Link href="/therapists">
              <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors underline decoration-dotted underline-offset-4">
                Looking for a therapist?
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
