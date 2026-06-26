import { Calendar, Clock, Users, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/PageLayout";

const CalendarSync = () => {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Calendar Sync
            </h1>
            <p className="text-muted-foreground">
              Organization and planning made simple
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Event
          </Button>
        </div>

        {/* Calendar Integration Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Calendar className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Google Calendar</CardTitle>
              <CardDescription>Sync with Google Calendar</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Connect
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Calendar className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Outlook Calendar</CardTitle>
              <CardDescription>Sync with Microsoft Outlook</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Connect
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Calendar className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Apple Calendar</CardTitle>
              <CardDescription>Sync with iCloud Calendar</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Connect
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-2 rounded">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Sample Event {i}</h3>
                      <p className="text-sm text-muted-foreground">
                        Today at {12 + i}:00 PM
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Shared Calendars */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Shared Calendars
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Collaborate with your team by sharing calendars
            </p>
            <Button variant="outline" className="mt-4">
              Share Calendar
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default CalendarSync;
