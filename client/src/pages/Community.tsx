import { useState } from "react";
import { useCommunityPosts, useCreatePost, useLikePost } from "@/hooks/use-aroha";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Heart, Share2, Filter, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

export default function Community() {
  const [activeTab, setActiveTab] = useState("all");
  const { data: posts, isLoading } = useCommunityPosts(activeTab === "all" ? undefined : activeTab);
  const { mutate: createPost, isPending: posting } = useCreatePost();
  const { mutate: likePost } = useLikePost();
  const [newPost, setNewPost] = useState("");

  const topics = [
    { id: "all", label: "All" },
    { id: "Anxiety", label: "Anxiety" },
    { id: "School", label: "School" },
    { id: "Relationships", label: "Relationships" },
  ];

  const handlePost = () => {
    if (!newPost.trim()) return;
    createPost({
      title: "Quick Thought", // Simplifying for micro-blog style
      content: newPost,
      topic: activeTab === "all" ? "General" : activeTab,
      isAnonymous: true
    }, {
      onSuccess: () => setNewPost("")
    });
  };

  return (
    <div className="page-container pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Community Feed</h1>
        <p className="text-sm text-muted-foreground">Anonymous support from peers like you.</p>
      </div>

      {/* Topics Filters */}
      <div className="overflow-x-auto no-scrollbar pb-4 -mx-4 px-4">
        <div className="flex gap-2">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setActiveTab(topic.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                activeTab === topic.id
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {topic.label}
            </button>
          ))}
        </div>
      </div>

      {/* Post Input */}
      <div className="bg-card border rounded-2xl p-4 mb-6 shadow-sm">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex-shrink-0" />
          <div className="flex-1">
            <Input
              placeholder="Share what's on your mind (anonymous)..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="border-none bg-muted/30 focus-visible:ring-0 mb-3"
            />
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <ShieldCheckIcon className="w-3 h-3" /> Anonymous
              </span>
              <Button 
                size="sm" 
                className="rounded-full px-6" 
                onClick={handlePost} 
                disabled={posting || !newPost.trim()}
              >
                {posting ? "..." : <><Send className="w-3 h-3 mr-2" /> Post</>}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
        ) : (
          <AnimatePresence mode="popLayout">
            {posts?.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-card border rounded-2xl p-5 shadow-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                      ?
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Anonymous</p>
                      <p className="text-[10px] text-muted-foreground">
                        {formatDistanceToNow(new Date(post.createdAt!), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-normal opacity-70">
                    {post.topic}
                  </Badge>
                </div>
                
                <p className="text-sm leading-relaxed mb-4">{post.content}</p>

                <div className="flex items-center gap-6 pt-2 border-t border-border/40">
                  <button 
                    onClick={() => likePost(post.id)}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-pink-500 transition-colors group"
                  >
                    <Heart className="w-4 h-4 group-hover:fill-pink-500 transition-colors" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>Reply</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-muted-foreground ml-auto">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
