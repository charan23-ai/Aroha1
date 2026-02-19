import { useState } from "react";
import { useTherapists } from "@/hooks/use-aroha";
import { MapPin, Star, Phone, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Therapists() {
  const [search, setSearch] = useState("");
  const { data: therapists, isLoading } = useTherapists(search);

  // Mock data if empty since we might not have seeded data immediately
  const displayTherapists = therapists?.length ? therapists : [
    { id: 1, name: "Dr. Sarah Chen", specialty: "Anxiety & Depression", location: "Online / New York", priceRange: "$$", isVerified: true, imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
    { id: 2, name: "James Wilson", specialty: "Teen Counseling", location: "London, UK", priceRange: "$$$", isVerified: true, imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" },
    { id: 3, name: "Maria Rodriguez", specialty: "Family Therapy", location: "Online", priceRange: "$$", isVerified: true, imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" }
  ];

  return (
    <div className="page-container pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Find Support</h1>
        <p className="text-muted-foreground">Verified professionals ready to help.</p>
      </div>

      <div className="sticky top-0 bg-background/80 backdrop-blur-md z-30 py-2 mb-4">
        <Input 
          placeholder="Search by name or specialty..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl border-border bg-card shadow-sm"
        />
      </div>

      <div className="grid gap-4">
        {displayTherapists.map((therapist) => (
          <div key={therapist.id} className="bg-card border rounded-2xl p-4 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
            <img 
              src={therapist.imageUrl || ""} 
              alt={therapist.name}
              className="w-20 h-20 rounded-xl object-cover bg-muted"
            />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-lg">{therapist.name}</h3>
                {therapist.isVerified && (
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full">VERIFIED</span>
                )}
              </div>
              <p className="text-primary text-sm font-medium mb-1">{therapist.specialty}</p>
              
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                <MapPin className="w-3 h-3" /> {therapist.location}
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="h-8 text-xs flex-1">
                  Profile
                </Button>
                <Button size="sm" className="h-8 text-xs flex-1">
                  Connect
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
