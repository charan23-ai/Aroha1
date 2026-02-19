import { useState } from "react";
import { useJournal, useCreateJournalEntry, useDeleteJournalEntry } from "@/hooks/use-aroha";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Lock, X, Save, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Journal() {
  const { data: entries, isLoading } = useJournal();
  const { mutate: createEntry, isPending: creating } = useCreateJournalEntry();
  const { mutate: deleteEntry, isPending: deleting } = useDeleteJournalEntry();
  const [isNewOpen, setIsNewOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!content.trim()) return;
    createEntry({
      title: title || "Untitled Entry",
      content,
      isPrivate: true,
      moodTag: "neutral", // Could be enhanced with mood selector
      type: "text"
    }, {
      onSuccess: () => {
        setIsNewOpen(false);
        setTitle("");
        setContent("");
      }
    });
  };

  return (
    <div className="page-container relative min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Safe Vault <Lock className="w-5 h-5 text-muted-foreground" />
          </h1>
          <p className="text-sm text-muted-foreground">Your private thoughts, encrypted and secure.</p>
        </div>
        <Dialog open={isNewOpen} onOpenChange={setIsNewOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-full w-12 h-12 p-0 shadow-lg shadow-primary/25 btn-bounce">
              <Plus className="w-6 h-6" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md w-[95%] rounded-2xl sm:rounded-3xl p-0 overflow-hidden bg-card border-none shadow-2xl">
            <div className="bg-primary/5 p-6 pb-2 border-b border-border/50">
              <DialogHeader>
                <DialogTitle>New Entry</DialogTitle>
              </DialogHeader>
              <Input
                placeholder="Title (optional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-4 bg-transparent border-none text-lg font-semibold placeholder:text-muted-foreground/50 focus-visible:ring-0 px-0 shadow-none"
              />
            </div>
            <div className="p-6 pt-2">
              <Textarea
                placeholder="Write your thoughts here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[200px] resize-none border-none focus-visible:ring-0 px-0 text-base shadow-none"
              />
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="ghost" onClick={() => setIsNewOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit} disabled={creating || !content.trim()}>
                  {creating ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save</>}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4 pb-20">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-muted/50 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : entries?.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <NotebookPen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <p>Your vault is empty. Start writing...</p>
          </div>
        ) : (
          <AnimatePresence>
            {entries?.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-card border rounded-2xl p-5 shadow-sm group hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg line-clamp-1">{entry.title}</h3>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                    {format(new Date(entry.createdAt!), 'MMM d, yyyy')}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                  {entry.content}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => deleteEntry(entry.id)}
                  disabled={deleting}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
