import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle } from 'lucide-react';
import { useSeedData } from '@/hooks/useSeedData';

const SeedData = () => {
  const { loading, createdPSPs, handleSeedData } = useSeedData();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Seed Sample PSP Data</CardTitle>
            <CardDescription>
              Create sample Property Service Providers with profiles and services for testing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <p className="text-muted-foreground">
                This will create 3 sample PSPs:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>Thomas Powell - Senior Real Estate Agent (Los Angeles)</li>
                <li>Sarah Martinez - Commercial Property Consultant (New York)</li>
                <li>Michael Chen - Mortgage Consultant (San Francisco)</li>
              </ul>
              <p className="text-sm text-muted-foreground">
                Each PSP will have 2 sample services.
              </p>
            </div>

            <Button 
              onClick={() => void handleSeedData()} 
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating Sample Data...
                </>
              ) : (
                'Create Sample PSPs'
              )}
            </Button>

            {createdPSPs.length > 0 && (
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <h3 className="font-semibold">Sample PSPs Created!</h3>
                </div>
                <div className="space-y-2">
                  {createdPSPs.map((psp, index) => (
                    <a
                      key={index}
                      href={`/psp/${psp.professional_id}`}
                      className="block p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                    >
                      <p className="text-sm font-medium">{psp.email}</p>
                      <p className="text-xs text-muted-foreground">
                        View Profile →
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default SeedData;
