import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { 
  type InsertMoodEntry, 
  type InsertJournalEntry, 
  type InsertPost, 
  type InsertDiagnosticResult 
} from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// ==========================================
// MOODS
// ==========================================
export function useMoods() {
  return useQuery({
    queryKey: [api.moods.list.path],
    queryFn: async () => {
      const res = await fetch(api.moods.list.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch moods");
      return api.moods.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateMood() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (data: InsertMoodEntry) => {
      const res = await fetch(api.moods.create.path, {
        method: api.moods.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to log mood");
      return api.moods.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.moods.list.path] });
      toast({ title: "Mood logged", description: "Thanks for checking in!" });
    },
  });
}

// ==========================================
// DIAGNOSTICS
// ==========================================
export function useDiagnosticHistory() {
  return useQuery({
    queryKey: [api.diagnostics.history.path],
    queryFn: async () => {
      const res = await fetch(api.diagnostics.history.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.diagnostics.history.responses[200].parse(await res.json());
    },
  });
}

export function useSubmitDiagnostic() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertDiagnosticResult) => {
      const res = await fetch(api.diagnostics.create.path, {
        method: api.diagnostics.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to submit diagnostic");
      return api.diagnostics.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.diagnostics.history.path] });
    },
  });
}

// ==========================================
// CHALLENGES
// ==========================================
export function useChallenges() {
  return useQuery({
    queryKey: [api.challenges.list.path],
    queryFn: async () => {
      const res = await fetch(api.challenges.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch challenges");
      return api.challenges.list.responses[200].parse(await res.json());
    },
  });
}

export function useCompleteChallenge() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.challenges.complete.path, { id });
      const res = await fetch(url, { 
        method: api.challenges.complete.method,
        credentials: "include"
      });
      if (!res.ok) throw new Error("Failed to complete challenge");
      return api.challenges.complete.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.challenges.list.path] });
      toast({ 
        title: "Challenge Complete!", 
        description: `You earned ${data.xpEarned} XP!`,
        className: "bg-green-100 border-green-200 text-green-800"
      });
    },
  });
}

// ==========================================
// JOURNAL
// ==========================================
export function useJournal() {
  return useQuery({
    queryKey: [api.journal.list.path],
    queryFn: async () => {
      const res = await fetch(api.journal.list.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch journal");
      return api.journal.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateJournalEntry() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (data: InsertJournalEntry) => {
      const res = await fetch(api.journal.create.path, {
        method: api.journal.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to save entry");
      return api.journal.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.journal.list.path] });
      toast({ title: "Saved", description: "Your thoughts are safe here." });
    },
  });
}

export function useDeleteJournalEntry() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.journal.delete.path, { id });
      const res = await fetch(url, { 
        method: api.journal.delete.method,
        credentials: "include" 
      });
      if (!res.ok) throw new Error("Failed to delete entry");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.journal.list.path] });
      toast({ title: "Deleted", description: "Entry removed from your vault." });
    },
  });
}

// ==========================================
// COMMUNITY
// ==========================================
export function useCommunityPosts(topic?: string) {
  return useQuery({
    queryKey: [api.community.list.path, topic],
    queryFn: async () => {
      let url = api.community.list.path;
      if (topic) url += `?topic=${topic}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch posts");
      return api.community.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (data: InsertPost) => {
      const res = await fetch(api.community.create.path, {
        method: api.community.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to post");
      return api.community.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.community.list.path] });
      toast({ title: "Posted", description: "Shared with the community." });
    },
  });
}

export function useLikePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.community.like.path, { id });
      const res = await fetch(url, { 
        method: api.community.like.method,
        credentials: "include"
      });
      if (!res.ok) throw new Error("Failed to like post");
      return api.community.like.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.community.list.path] });
    },
  });
}

// ==========================================
// THERAPISTS
// ==========================================
export function useTherapists(search?: string) {
  return useQuery({
    queryKey: [api.therapists.list.path, search],
    queryFn: async () => {
      let url = api.therapists.list.path;
      if (search) url += `?search=${search}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch therapists");
      return api.therapists.list.responses[200].parse(await res.json());
    },
  });
}
