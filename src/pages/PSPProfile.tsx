import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { careerApi } from '@/lib/api';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, MapPin, CheckCircle, Mail, Share2, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Professional {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar_url: string;
  specialty: string;
  rating: number;
  total_reviews: number;
  location: string;
  verified: boolean;
}

interface Service {
  id: string;
  title: string;
  description: string;
  specialty: string;
  price_starting: number;
  delivery_time_days: number;
  images: string[];
  is_active: boolean;
}

const PSPProfile = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [professional, setProfessional] = useState<Professional | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfessionalData = async () => {
      if (!id) return;

      try {
        const { data } = await careerApi.feed();
        const profiles = Array.isArray(data) ? data : data?.items ?? [];
        const found = profiles.find((p: { id: string }) => String(p.id) === id);

        if (found) {
          setProfessional({
            id: String(found.id),
            name: String(found.title ?? found.role ?? "Professional"),
            title: String(found.role ?? found.title ?? ""),
            bio: String(found.description ?? ""),
            avatar_url: "",
            specialty: String(found.role ?? ""),
            rating: 0,
            total_reviews: 0,
            location: String(found.industry ?? ""),
            verified: false,
          });
        }
        setServices([]);
      } catch (error) {
        console.error('Error fetching PSP data:', error);
        toast({
          title: 'Error',
          description: 'Failed to load professional profile',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    void fetchProfessionalData();
  }, [id, toast]);

  if (loading) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-64 bg-muted rounded-lg" />
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 bg-muted rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (!professional) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Professional Not Found</h1>
          <Link to="/referrals">
            <Button>Browse Professionals</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Hero Header with Background and Sidebar */}
      <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 border-b relative">
        <div className="container mx-auto px-4 py-12">
          {/* Right Sidebar - Positioned at top right */}
          <div className="absolute top-6 right-6 w-[340px] hidden lg:block space-y-6">
            {/* Price Range Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-3xl font-bold mb-1">
                  ${services.length > 0 
                    ? Math.min(...services.map(s => s.price_starting || 0)).toLocaleString()
                    : '25'} - $
                  {services.length > 0 
                    ? Math.max(...services.map(s => s.price_starting || 0)).toLocaleString()
                    : '30'}
                  <span className="text-lg text-muted-foreground font-normal">/hr</span>
                </h3>
                <p className="text-xs text-muted-foreground mb-6">Price range</p>
                
                <Button className="w-full" size="lg">
                  <Mail className="h-4 w-4 mr-2" />
                  Contact Me
                </Button>
              </CardContent>
            </Card>

            {/* Details Card */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between py-3 border-b">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">Location</span>
                  </div>
                  <span className="text-sm font-medium text-right">
                    {professional.location || 'Not specified'}
                  </span>
                </div>

                <div className="flex items-start justify-between py-3 border-b">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm">Type</span>
                  </div>
                  <span className="text-sm font-medium text-right">
                    {professional.verified ? 'Verified Freelancer' : 'Freelancer'}
                  </span>
                </div>

                <div className="flex items-start justify-between py-3 border-b">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Star className="h-4 w-4" />
                    <span className="text-sm">Rating</span>
                  </div>
                  <span className="text-sm font-medium">
                    {professional.rating.toFixed(1)} / 5.0
                  </span>
                </div>

                <div className="flex items-start justify-between py-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">Email</span>
                  </div>
                  <span className="text-sm font-medium text-right break-all">
                    contact@psp.com
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Skills Card */}
            {professional.specialty && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-4">My Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {professional.specialty.split(',').map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="text-sm">
                        {skill.trim()}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:pr-[380px]">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar & Name */}
              <div className="flex gap-6 items-start flex-1">
                <Avatar className="h-32 w-32 border-4 border-background shadow-lg">
                  <AvatarImage src={professional.avatar_url} alt={professional.name} />
                  <AvatarFallback className="text-3xl bg-primary/10">
                    {professional.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="space-y-3 flex-1">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-4xl font-bold">{professional.name}</h1>
                      {professional.verified && (
                        <CheckCircle className="h-6 w-6 text-primary fill-primary/20" />
                      )}
                    </div>
                    {professional.specialty && (
                      <p className="text-lg text-muted-foreground">{professional.specialty}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-6 flex-wrap text-sm">
                    <div className="flex items-center gap-1.5">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold text-lg">{professional.rating.toFixed(1)}</span>
                      <span className="text-muted-foreground">
                        ({professional.total_reviews} {professional.total_reviews === 1 ? 'Review' : 'Reviews'})
                      </span>
                    </div>
                    {professional.location && (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{professional.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 flex-wrap md:flex-nowrap">
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Heart className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <Card className="bg-background/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs text-muted-foreground">Project Success</p>
                </CardContent>
              </Card>
              <Card className="bg-background/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-2xl font-bold">{services.length}</p>
                  <p className="text-xs text-muted-foreground">Total Services</p>
                </CardContent>
              </Card>
              <Card className="bg-background/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs text-muted-foreground">Completed Service</p>
                </CardContent>
              </Card>
              <Card className="bg-background/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Mail className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs text-muted-foreground">In Queue Service</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-8">
        <div className="lg:pr-[380px]">
          {/* About Section */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">About Freelancer</h2>
              {professional.bio ? (
                <div className="prose prose-sm max-w-none text-muted-foreground">
                  {professional.bio.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="mb-4 last:mb-0">{paragraph}</p>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No bio available.</p>
              )}
            </CardContent>
          </Card>

          {/* Services Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Services by {professional.name.split(' ')[0]}
            </h2>
            
            {services.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center text-muted-foreground">
                  No services available at this time.
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {services.map((service) => (
                  <Link key={service.id} to={`/service/${service.id}`}>
                    <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group">
                      <CardContent className="p-0">
                        {service.images && service.images.length > 0 ? (
                          <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                            <img
                              src={service.images[0]}
                              alt={service.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ) : (
                          <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-t-lg" />
                        )}
                        
                        <div className="p-5 space-y-3">
                          {service.specialty && (
                            <Badge variant="secondary" className="text-xs">
                              {service.specialty}
                            </Badge>
                          )}
                          
                          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          
                          {service.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {service.description}
                            </p>
                          )}
                          
                          <div className="flex items-center justify-between pt-3 border-t">
                            <div>
                              <span className="text-xs text-muted-foreground">Starting at</span>
                              <p className="text-xl font-bold">
                                ${service.price_starting?.toLocaleString()}
                              </p>
                            </div>
                            {service.delivery_time_days && (
                              <div className="text-right">
                                <span className="text-xs text-muted-foreground">Delivery</span>
                                <p className="text-sm font-semibold">
                                  {service.delivery_time_days} {service.delivery_time_days === 1 ? 'day' : 'days'}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Sidebar - Shows below content on small screens */}
        <div className="lg:hidden mt-8 space-y-6">
          {/* Price Range Card */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-3xl font-bold mb-1">
                ${services.length > 0 
                  ? Math.min(...services.map(s => s.price_starting || 0)).toLocaleString()
                  : '25'} - $
                {services.length > 0 
                  ? Math.max(...services.map(s => s.price_starting || 0)).toLocaleString()
                  : '30'}
                <span className="text-lg text-muted-foreground font-normal">/hr</span>
              </h3>
              <p className="text-xs text-muted-foreground mb-6">Price range</p>
              
              <Button className="w-full" size="lg">
                <Mail className="h-4 w-4 mr-2" />
                Contact Me
              </Button>
            </CardContent>
          </Card>

          {/* Details Card */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between py-3 border-b">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">Location</span>
                </div>
                <span className="text-sm font-medium text-right">
                  {professional.location || 'Not specified'}
                </span>
              </div>

              <div className="flex items-start justify-between py-3 border-b">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Type</span>
                </div>
                <span className="text-sm font-medium text-right">
                  {professional.verified ? 'Verified Freelancer' : 'Freelancer'}
                </span>
              </div>

              <div className="flex items-start justify-between py-3 border-b">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Star className="h-4 w-4" />
                  <span className="text-sm">Rating</span>
                </div>
                <span className="text-sm font-medium">
                  {professional.rating.toFixed(1)} / 5.0
                </span>
              </div>

              <div className="flex items-start justify-between py-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">Email</span>
                </div>
                <span className="text-sm font-medium text-right break-all">
                  contact@psp.com
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Skills Card */}
          {professional.specialty && (
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4">My Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {professional.specialty.split(',').map((skill, idx) => (
                    <Badge key={idx} variant="secondary" className="text-sm">
                      {skill.trim()}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default PSPProfile;
