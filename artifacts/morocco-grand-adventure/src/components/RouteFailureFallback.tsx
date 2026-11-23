import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

// Shown by the routed-page ErrorBoundary in App.tsx when a route's lazy
// import rejects or a page throws during render. Deliberately has no access
// to Layout/Navbar (the failing route never got that far), so it fills the
// page on its own rather than sitting in a half-height content slot — same
// "this whole page failed" register as pages/not-found.tsx, not the
// transient min-h-[60vh] PageLoader used while a route is still loading.
export function RouteFailureFallback() {
  const { t } = useLanguage();
  return (
    <div role="alert" className="min-h-screen w-full flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md text-center">
        <AlertCircle className="h-10 w-10 text-destructive mx-auto mb-4" aria-hidden="true" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('error_boundary_heading')}</h1>
        <p className="text-sm text-gray-600 mb-6">{t('error_boundary_message')}</p>
        <Button size="lg" onClick={() => window.location.reload()}>
          {t('error_boundary_reload')}
        </Button>
      </div>
    </div>
  );
}
