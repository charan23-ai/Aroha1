import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useMoods, useCreateMood, useChallenges } from "@/hooks/use-aroha";
import { MoodSlider } from "@/components/MoodSlider";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp, Trophy, ArrowRight, Sun } from "lucide-react";
import { Link } from "wouter";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { format, subDays } from "date-fns";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: moods, isLoading: loadingMoods } = useMoods();
  const { data: challenges } = useChallenges();
  const { mutate: logMood, isPending: logging } = useCreateMood();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const handleMoodSubmit = () => {
    if (selectedMood) {
      logMood({ moodScore: selectedMood, emotions: [] }); // Simplified for UI
      setSelectedMood(null);
    }
  };

  const chartData = moods?.slice(0, 7).reverse().map(m => ({
    day: format(new Date(m.createdAt!), 'EEE'),
    score: m.moodScore
  })) || [];

  // If no data, show mock data for visualization
  const displayData = chartData.length > 0 ? chartData : [
    { day: 'Mon', score: 3 }, { day: 'Tue', score: 4 }, { day: 'Wed', score: 2 },
    { day: 'Thu', score: 3 }, { day: 'Fri', score: 5 }, { day: 'Sat', score: 4 }
  ];

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {greeting()}, <span className="text-primary">{user?.firstName || "Friend"}</span>
          </h1>
          <p className="text-muted-foreground text-sm">Ready for a fresh start?</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          {user?.profileImageUrl ? (
            <img src={user.profileImageUrl} alt="Profile" className="w-full h-full rounded-full object-cover" />
          ) : (
            <Sun className="w-5 h-5 text-primary" />
          )}
        </div>
      </div>

      {/* Mood Check-in Card */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card p-6 mb-6"
      >
        <h2 className="text-lg font-semibold mb-4 text-center">How are you feeling right now?</h2>
        <MoodSlider onSelect={setSelectedMood} selected={selectedMood || undefined} />
        
        <AnimatePresence>
          {selectedMood && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4"
            >
              <Button 
                onClick={handleMoodSubmit} 
                disabled={logging}
                className="w-full rounded-xl"
              >
                {logging ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Save Mood"}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Diagnostic Quiz Prompt (If no history) */}
      <Link href="/quiz">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white shadow-lg shadow-indigo-500/20 mb-6 cursor-pointer transform transition-transform hover:scale-[1.02] active:scale-100 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-bold text-lg mb-1">Discover your mind</h3>
            <p className="text-white/90 text-sm mb-4">Take our 2-minute check-up to get personalized insights.</p>
            <div className="inline-flex items-center text-sm font-medium bg-white/20 px-3 py-1.5 rounded-lg backdrop-blur-sm">
              Start Quiz <ArrowRight className="w-4 h-4 ml-2" />
            </div>
          </div>
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
        </div>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
        {/* Weekly Insights */}
        <div className="bg-card border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <h3 className="font-semibold">Weekly Mood</h3>
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Last 7 Days</span>
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={displayData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8' }} 
                  dy={10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3} 
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Challenge */}
        <div className="bg-card border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold">Today's Challenge</h3>
          </div>
          
          {challenges && challenges.length > 0 ? (
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">{challenges[0].title}</h4>
              <p className="text-xs text-muted-foreground line-clamp-2">{challenges[0].description}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-md">
                  +{challenges[0].xpPoints} XP
                </span>
                <Link href="/challenges">
                  <Button variant="ghost" size="sm" className="h-8 text-xs">View All</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-4 text-muted-foreground text-sm">
              All caught up! 🎉
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
