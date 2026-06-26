"use client";

import { useNavigate } from "react-router-dom";
import Carousel from "@/components/ui/carousel-3d";

interface PlatformCategory {
  category_id: string;
  title: string;
  tagline: string;
  description: string;
  path: string;
}

interface PlatformsCarouselProps {
  platforms: PlatformCategory[];
}

export default function PlatformsCarousel({ platforms }: PlatformsCarouselProps) {
  const navigate = useNavigate();

  // Map platform categories to slide data format
  const slideData = platforms.slice(0, 6).map((platform) => ({
    title: platform.title,
    button: "Explore Platform",
    src: getPlatformImage(platform.category_id),
    onButtonClick: () => {
      navigate(platform.path);
    },
  }));

  return (
    <div className="relative overflow-hidden bg-white w-full h-full py-20">
      <h2 className="text-3xl font-bold text-foreground text-center py-10">Platforms</h2>
      <Carousel slides={slideData} />
    </div>
  );
}

// Helper function to get platform images
function getPlatformImage(categoryId: string): string {
  const imageMap: Record<string, string> = {
    "life-coordination": "https://images.unsplash.com/photo-1494806812796-244fe51b774d?q=80&w=3534&auto=format&fit=crop&ixlib=rb-4.0.3",
    "learn-teach": "https://images.unsplash.com/photo-1518710843675-2540dd79065c?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3",
    "office": "https://images.unsplash.com/photo-1590041794748-2d8eb73a571c?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3",
    "directory-evolution": "https://images.unsplash.com/photo-1679420437432-80cfbf88986c?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
    "ecommerce": "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3",
    "career": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=3584&auto=format&fit=crop&ixlib=rb-4.0.3",
  };

  return (
    imageMap[categoryId] ||
    "https://images.unsplash.com/photo-1494806812796-244fe51b774d?q=80&w=3534&auto=format&fit=crop&ixlib=rb-4.0.3"
  );
}
