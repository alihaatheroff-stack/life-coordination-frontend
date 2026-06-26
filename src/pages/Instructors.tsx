import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Star, Clock, Award, Calendar, Users, Video } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { useInstructors } from "@/hooks/useInstructors";

const Instructors = () => {
  const { instructors, loading, bookInstructor } = useInstructors();

  const scrollToInstructors = () => {
    document.getElementById("instructors-list")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 px-4">
          <div className="container mx-auto max-w-6xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Get Expert Support with Real-Time or Scheduled Check-Ins
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Connect with trained instructors who guide you through learning, growth, and accountability — anytime you need it.
            </p>
            <div className="flex justify-center mb-8">
              <div className="w-full max-w-2xl h-64 bg-muted rounded-lg flex items-center justify-center">
                <Users className="w-24 h-24 text-primary" />
              </div>
            </div>
            <Button size="lg" onClick={scrollToInstructors} className="text-lg px-8">
              Find an Instructor
            </Button>
          </div>
        </section>

        <section className="py-16 px-4 bg-card">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>Choose Your Instructor</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground">
                    Select from verified experts in different fields.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>Pick a Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground">
                    Book an instant or future session at your convenience.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Video className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>Join Your Session</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground">
                    Meet via chat, video, or call — directly through the app.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="instructors-list" className="py-16 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Meet Our Instructors
            </h2>

            {loading ? (
              <div className="text-center py-12">Loading instructors...</div>
            ) : instructors.length === 0 ? (
              <Card className="max-w-2xl mx-auto">
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground mb-4">No instructors available yet</p>
                  <p className="text-sm">Check back soon for expert instructors!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {instructors.map((instructor) => (
                  <Card key={instructor.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle>{instructor.name}</CardTitle>
                      <CardDescription>
                        {instructor.specializations.join(", ")}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {instructor.bio}
                      </p>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{instructor.rating}</span>
                          <span className="text-muted-foreground">
                            ({instructor.total_reviews})
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{instructor.experience_years}y exp</span>
                        </div>
                      </div>

                      {instructor.certifications && instructor.certifications.length > 0 && (
                        <div className="flex items-start gap-2">
                          <Award className="h-4 w-4 mt-1 text-primary" />
                          <div className="flex-1">
                            <p className="text-xs font-semibold">Certifications:</p>
                            <p className="text-xs text-muted-foreground">
                              {instructor.certifications.join(", ")}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                          <p className="text-2xl font-bold text-primary">
                            ${instructor.hourly_rate}
                          </p>
                          <p className="text-xs text-muted-foreground">per hour</p>
                        </div>
                        <Button
                          onClick={() => void bookInstructor()}
                          size="sm"
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-16 px-4 bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              Your growth starts with the right guidance.
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Book a one-on-one session with a trusted instructor today.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <a href="/auth">Get Started with an Instructor</a>
            </Button>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default Instructors;
