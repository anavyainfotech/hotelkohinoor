import * as React from "react";
import {
  Wind,
  Tv,
  Wifi,
  Zap,
  Coffee,
  Car,
  Droplets,
  ShieldCheck,
  Sparkles,
  BedDouble,
  Users,
  Bath,
  Music,
  Check,
} from "lucide-react";

export function AmenityIcon({ name, className = "w-4 h-4" }: { name: string; className?: string }) {
  switch (name) {
    case "Wind":
      return <Wind className={className} />;
    case "Tv":
      return <Tv className={className} />;
    case "Wifi":
      return <Wifi className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Coffee":
      return <Coffee className={className} />;
    case "Car":
      return <Car className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "Shield":
      return <ShieldCheck className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Bed":
      return <BedDouble className={className} />;
    case "Users":
      return <Users className={className} />;
    case "Bath":
      return <Bath className={className} />;
    case "Music":
      return <Music className={className} />;
    default:
      return <Check className={className} />;
  }
}
