import { useParams, Link } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, MapPin, CheckCircle, Clock, DollarSign, ArrowLeft } from 'lucide-react';
import { useServiceDetail } from '@/hooks/useServiceDetail';

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { service, professional, loading } = useServiceDetail(id);

  if (loading) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-96 bg-muted rounded-lg" />
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 h-64 bg-muted rounded-lg" />
              <div className="h-64 bg-muted rounded-lg" />
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (!service || !professional) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <Link to="/referrals">
            <Button>Browse Services</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        <Link to={`/psp/${professional.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to {professional.name}'s Profile
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              {service.images && service.images.length > 0 ? (
                <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-6">
                  <img
                    src={service.images[0]}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg mb-6" />
              )}

              <div className="space-y-4">
                {service.specialty && (
                  <Badge variant="secondary">{service.specialty}</Badge>
                )}
                <h1 className="text-4xl font-bold">{service.title}</h1>
                <p className="text-lg text-muted-foreground">{service.description}</p>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">Service Details</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <DollarSign className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Starting Price</p>
                      <p className="text-2xl font-bold text-primary">
                        ${service.price_starting?.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Delivery Time</p>
                      <p className="text-2xl font-bold">
                        {service.delivery_time_days} days
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">What's Included</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Professional consultation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Detailed analysis and documentation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Ongoing support throughout the process
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Final delivery with complete documentation
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-4">
              <CardContent className="p-6 space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Starting at</p>
                  <p className="text-3xl font-bold">
                    ${service.price_starting?.toLocaleString()}
                  </p>
                </div>

                <Button className="w-full" size="lg">
                  Contact for Booking
                </Button>

                <div className="pt-4 border-t space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {service.delivery_time_days} day delivery
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">About the Provider</h3>
                <Link to={`/psp/${professional.id}`} className="block hover:opacity-80">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={professional.avatar_url} alt={professional.name} />
                      <AvatarFallback className="text-lg">
                        {professional.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{professional.name}</p>
                        {professional.verified && (
                          <CheckCircle className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {professional.title}
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{professional.rating.toFixed(1)}</span>
                          <span className="text-muted-foreground">
                            ({professional.total_reviews})
                          </span>
                        </div>
                      </div>
                      {professional.location && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                          <MapPin className="h-3 w-3" />
                          <span>{professional.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
                <Button variant="outline" className="w-full mt-4" asChild>
                  <Link to={`/psp/${professional.id}`}>
                    View Full Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ServiceDetail;
