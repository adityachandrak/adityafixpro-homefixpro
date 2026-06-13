import { createBrowserRouter } from 'react-router';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailsPage } from './pages/ServiceDetailsPage';
import { BookingPage } from './pages/BookingPage';
import { PricingPage } from './pages/PricingPage';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { ProviderDashboard } from './pages/ProviderDashboard';
import { ProviderJobsPage } from './pages/ProviderJobsPage';
import { ProviderEarningsPage } from './pages/ProviderEarningsPage';
import { ProviderCalendarPage } from './pages/ProviderCalendarPage';
import { ProviderReviewsPage } from './pages/ProviderReviewsPage';
import { ProviderSettingsPage } from './pages/ProviderSettingsPage';
import { PaymentSuccessPage } from './pages/PaymentSuccessPage';
import { ReviewPage } from './pages/ReviewPage';
import { AdminGuard } from './components/AdminGuard';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminServicesPage } from './pages/AdminServicesPage';
import { AdminServiceFormPage } from './pages/AdminServiceFormPage';

export const router = createBrowserRouter([
  {
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: '/',
        element: <LandingPage />,
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/signup',
        element: <SignupPage />,
      },
      {
        path: '/services',
        element: <ServicesPage />,
      },
      {
        path: '/service/:id',
        element: <ServiceDetailsPage />,
      },
      {
        path: '/booking',
        element: <BookingPage />,
      },
      {
        path: '/booking/:id',
        element: <BookingPage />,
      },
      {
        path: '/pricing',
        element: <PricingPage />,
      },
      {
        path: '/payment-success',
        element: <PaymentSuccessPage />,
      },
      {
        path: '/review/:bookingId',
        element: <ReviewPage />,
      },
      {
        path: '/customer/dashboard',
        element: <CustomerDashboard />,
      },
      {
        path: '/customer/bookings',
        element: <MyBookingsPage />,
      },
      {
        path: '/customer/favorites',
        element: <CustomerDashboard />,
      },
      {
        path: '/customer/reviews',
        element: <CustomerDashboard />,
      },
      {
        path: '/customer/payments',
        element: <CustomerDashboard />,
      },
      {
        path: '/customer/settings',
        element: <CustomerDashboard />,
      },
      {
        path: '/provider/dashboard',
        element: <ProviderDashboard />,
      },
      {
        path: '/provider/jobs',
        element: <ProviderJobsPage />,
      },
      {
        path: '/provider/earnings',
        element: <ProviderEarningsPage />,
      },
      {
        path: '/provider/calendar',
        element: <ProviderCalendarPage />,
      },
      {
        path: '/provider/reviews',
        element: <ProviderReviewsPage />,
      },
      {
        path: '/provider/settings',
        element: <ProviderSettingsPage />,
      },
      {
        path: '/admin-dashboard',
        element: (
          <AdminGuard>
            <AdminDashboard />
          </AdminGuard>
        ),
      },
      {
        path: '/admin-services',
        element: (
          <AdminGuard>
            <AdminServicesPage />
          </AdminGuard>
        ),
      },
      {
        path: '/admin-services/add',
        element: (
          <AdminGuard>
            <AdminServiceFormPage />
          </AdminGuard>
        ),
      },
      {
        path: '/admin-services/edit/:id',
        element: (
          <AdminGuard>
            <AdminServiceFormPage />
          </AdminGuard>
        ),
      },
      {
        path: '/customer-dashboard',
        element: <CustomerDashboard />,
      },
      {
        path: '/provider-dashboard',
        element: <ProviderDashboard />,
      },
      {
        path: '/my-bookings',
        element: <MyBookingsPage />,
      },
    ],
  },
]);
