import { MapPin, Search, Navigation, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageLayout } from "@/components/layout/PageLayout";

const Maps = () => {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Maps
          </h1>
          <p className="text-muted-foreground">
            Discover locations and navigate with ease
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search for places, addresses, or landmarks..."
            className="pl-10"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Navigation className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-base">Directions</CardTitle>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <MapPin className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-base">Save Place</CardTitle>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Layers className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-base">Layers</CardTitle>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <MapPin className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-base">Nearby</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Map Placeholder */}
        <Card>
          <CardContent className="p-0">
            <div className="relative h-[500px] bg-muted rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <MapPin className="h-16 w-16 mx-auto text-primary" />
                  <div>
                    <p className="font-semibold text-lg">Interactive Map</p>
                    <p className="text-muted-foreground">
                      Map integration coming soon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Saved Places */}
        <Card>
          <CardHeader>
            <CardTitle>Saved Places</CardTitle>
            <CardDescription>Your frequently visited locations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {["Home", "Work", "Church", "Community Center"].map((place, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="font-medium">{place}</span>
                  </div>
                  <Button variant="ghost" size="sm">
                    Navigate
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Maps;
