import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

interface Professional {
  id: string;
  name: string;
  title: string;
  location: string;
  lat?: number;
  lng?: number;
  rating?: number;
}

interface ReferralsMapProps {
  professionals: Professional[];
  onProfessionalClick?: (id: string) => void;
}

export const ReferralsMap = ({ professionals, onProfessionalClick }: ReferralsMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const [isTokenSet, setIsTokenSet] = useState(false);
  const markers = useRef<mapboxgl.Marker[]>([]);

  const initializeMap = (token: string) => {
    if (!mapContainer.current || !token) return;

    mapboxgl.accessToken = token;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-98.5795, 39.8283], // Center of US
      zoom: 4,
    });

    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add markers for professionals with coordinates
    professionals.forEach((professional) => {
      if (professional.lat && professional.lng && map.current) {
        // Create custom marker element
        const el = document.createElement('div');
        el.className = 'cursor-pointer';
        el.innerHTML = `
          <div class="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
        `;

        el.addEventListener('click', () => {
          onProfessionalClick?.(professional.id);
        });

        const marker = new mapboxgl.Marker(el)
          .setLngLat([professional.lng, professional.lat])
          .setPopup(
            new mapboxgl.Popup({ offset: 25 })
              .setHTML(`
                <div class="p-2">
                  <h3 class="font-semibold">${professional.name}</h3>
                  <p class="text-sm text-muted-foreground">${professional.title}</p>
                  <p class="text-xs text-muted-foreground mt-1">${professional.location}</p>
                  ${professional.rating ? `<p class="text-xs mt-1">⭐ ${professional.rating}</p>` : ''}
                </div>
              `)
          )
          .addTo(map.current);

        markers.current.push(marker);
      }
    });

    // Fit map to show all markers
    if (markers.current.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      markers.current.forEach((marker) => {
        bounds.extend(marker.getLngLat());
      });
      map.current.fitBounds(bounds, { padding: 50, maxZoom: 12 });
    }
  };

  const handleSetToken = () => {
    if (mapboxToken.trim()) {
      setIsTokenSet(true);
      initializeMap(mapboxToken);
    }
  };

  useEffect(() => {
    return () => {
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];
      map.current?.remove();
    };
  }, []);

  useEffect(() => {
    if (isTokenSet && map.current) {
      // Update markers when professionals change
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];
      
      professionals.forEach((professional) => {
        if (professional.lat && professional.lng && map.current) {
          const el = document.createElement('div');
          el.className = 'cursor-pointer';
          el.innerHTML = `
            <div class="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          `;

          el.addEventListener('click', () => {
            onProfessionalClick?.(professional.id);
          });

          const marker = new mapboxgl.Marker(el)
            .setLngLat([professional.lng, professional.lat])
            .setPopup(
              new mapboxgl.Popup({ offset: 25 })
                .setHTML(`
                  <div class="p-2">
                    <h3 class="font-semibold">${professional.name}</h3>
                    <p class="text-sm text-muted-foreground">${professional.title}</p>
                    <p class="text-xs text-muted-foreground mt-1">${professional.location}</p>
                    ${professional.rating ? `<p class="text-xs mt-1">⭐ ${professional.rating}</p>` : ''}
                  </div>
                `)
            )
            .addTo(map.current);

          markers.current.push(marker);
        }
      });
    }
  }, [professionals, isTokenSet, onProfessionalClick]);

  if (!isTokenSet) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-muted/20">
        <div className="max-w-md p-6 space-y-4 text-center">
          <MapPin className="h-12 w-12 mx-auto text-muted-foreground" />
          <h3 className="font-semibold text-lg">Map View</h3>
          <p className="text-sm text-muted-foreground">
            To enable the map view, please enter your Mapbox public token. Get yours at{' '}
            <a 
              href="https://mapbox.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              mapbox.com
            </a>
          </p>
          <div className="flex gap-2">
            <Input
              placeholder="pk.eyJ1..."
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              type="password"
            />
            <Button onClick={handleSetToken}>Set</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0" />
      
      {/* Map overlay info */}
      <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-sm p-3 rounded-lg shadow-lg">
        <p className="text-xs font-medium">
          <MapPin className="h-3 w-3 inline mr-1" />
          {professionals.filter(p => p.lat && p.lng).length} locations
        </p>
      </div>
    </div>
  );
};
