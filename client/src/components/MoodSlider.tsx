import { useState } from "react";
import { motion } from "framer-motion";
import { Smile, Meh, Frown, Annoyed, Heart } from "lucide-react";

interface MoodSliderProps {
  onSelect: (value: number) => void;
  selected?: number;
}

export function MoodSlider({ onSelect, selected }: MoodSliderProps) {
  const moods = [
    { value: 1, icon: Frown, label: "Rough", color: "bg-red-400" },
    { value: 2, icon: Annoyed, label: "Anxious", color: "bg-orange-400" },
    { value: 3, icon: Meh, label: "Okay", color: "bg-yellow-400" },
    { value: 4, icon: Smile, label: "Good", color: "bg-green-400" },
    { value: 5, icon: Heart, label: "Great", color: "bg-pink-400" },
  ];

  return (
    <div className="flex justify-between items-center w-full max-w-sm mx-auto p-4">
      {moods.map((mood) => {
        const isSelected = selected === mood.value;
        const Icon = mood.icon;
        
        return (
          <div key={mood.value} className="flex flex-col items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelect(mood.value)}
              className={`
                w-12 h-12 rounded-full flex items-center justify-center shadow-sm transition-all duration-200
                ${isSelected ? `${mood.color} text-white shadow-lg ring-2 ring-offset-2 ring-primary/20` : "bg-card hover:bg-muted text-muted-foreground"}
              `}
            >
              <Icon className="w-6 h-6" />
            </motion.button>
            <span className={`text-xs font-medium ${isSelected ? "text-foreground" : "text-muted-foreground"}`}>
              {mood.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
