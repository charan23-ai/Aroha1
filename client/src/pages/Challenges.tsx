import { useChallenges, useCompleteChallenge } from "@/hooks/use-aroha";
import { motion } from "framer-motion";
import { Trophy, CheckCircle2, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function Challenges() {
  const { data: challenges, isLoading } = useChallenges();
  const { mutate: complete, isPending } = useCompleteChallenge();

  // Mock user progress
  const userXP = 340;
  const nextLevel = 500;
  const progress = (userXP / nextLevel) * 100;

  return (
    <div className="page-container pb-24">
      {/* Level Header */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-6 text-white mb-8 shadow-xl shadow-indigo-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8" />
        
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-white/80 text-sm font-medium mb-1">Current Level</p>
              <h1 className="text-3xl font-bold">Mindful Explorer</h1>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-yellow-300">{userXP}</span>
              <span className="text-white/60 text-sm"> / {nextLevel} XP</span>
            </div>
          </div>
          <Progress value={progress} className="h-3 bg-black/20" indicatorClassName="bg-yellow-400" />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
        <h2 className="text-xl font-bold">Daily Challenges</h2>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          challenges?.map((challenge, i) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border rounded-2xl p-5 shadow-sm relative overflow-hidden group"
            >
              {/* Category Strip */}
              <div className={cn(
                "absolute left-0 top-0 bottom-0 w-1.5",
                challenge.category === "mindfulness" ? "bg-blue-400" :
                challenge.category === "gratitude" ? "bg-pink-400" : "bg-green-400"
              )} />
              
              <div className="pl-3">
                <div className="flex justify-between items-start mb-2">
                  <span className={cn(
                    "text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md",
                    challenge.category === "mindfulness" ? "bg-blue-100 text-blue-700" :
                    challenge.category === "gratitude" ? "bg-pink-100 text-pink-700" : "bg-green-100 text-green-700"
                  )}>
                    {challenge.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full border border-yellow-100">
                    <Trophy className="w-3 h-3" /> +{challenge.xpPoints} XP
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-1">{challenge.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{challenge.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" /> {challenge.durationMinutes} min
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => complete(challenge.id)} 
                    disabled={isPending}
                    className={cn(
                      "rounded-full transition-all duration-300",
                      "hover:shadow-lg hover:shadow-primary/20 active:scale-95"
                    )}
                  >
                    Complete <CheckCircle2 className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
