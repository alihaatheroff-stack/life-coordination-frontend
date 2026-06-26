import { ContextManager } from '@/components/context-manager';
import { PageLayout } from '@/components/layout/PageLayout';

export default function ContextManagerPage() {
  return (
    <PageLayout>
      <div className="container mx-auto py-8 px-4">
        <ContextManager />
      </div>
    </PageLayout>
  );
}
