import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Menu } from 'lucide-react';
import API from '../api/api';
import { AdminSidebar } from '../components/AdminSidebar';
import { GlassButton } from '../components/GlassButton';
import { GlassCard } from '../components/GlassCard';
import { Navbar } from '../components/Navbar';

type AdminService = {
  service_id: number;
  title: string;
  category: string;
  company_name?: string;
  provider_user_name?: string;
  price: number | string;
  duration_minutes: number;
  is_active: boolean | number;
};

export function AdminServicesPage() {
  const [services, setServices] = useState<AdminService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await API.get('/services');
      setServices(response.data.services || []);
    } catch (servicesError: any) {
      setError(servicesError.response?.data?.message || 'Failed to fetch services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (serviceId: number) => {
    const confirmDelete = window.confirm('Are you sure you want to deactivate this service?');

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/services/${serviceId}`);
      await fetchServices();
    } catch (deleteError: any) {
      setError(deleteError.response?.data?.message || 'Failed to deactivate service.');
    }
  };

  return (
    <div className="admin-page min-h-screen relative overflow-x-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="dashboard" onMenuClick={() => setSidebarOpen(true)} />
      <AdminSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="admin-content lg:pl-64 pt-24 p-4 lg:p-8 relative z-10 min-w-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center justify-between mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden inline-flex w-fit items-center gap-2 px-4 py-3 rounded-2xl glass text-[var(--foreground)]"
              >
                <Menu className="w-5 h-5" />
                Menu
              </button>
              <div className="min-w-0">
                <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-2">Manage Services & Pricing</h1>
                <p className="text-[var(--foreground-secondary)] text-base sm:text-lg">
                  Assign providers and set service costs from one place.
                </p>
              </div>
            </div>

            <Link to="/admin-services/add" className="w-full sm:w-auto">
              <GlassButton variant="primary" size="md" className="w-full sm:w-auto">
                Add Service
              </GlassButton>
            </Link>
          </div>

          {error && (
            <p className="mb-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {!loading && services.length === 0 && (
            <GlassCard className="p-6 sm:p-8 text-center">
              <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-2">No services yet</h2>
              <p className="text-[var(--foreground-secondary)] mb-5">
                Add your first service to make it available on the customer services page.
              </p>
              <Link to="/admin-services/add">
                <GlassButton variant="primary" size="md">
                  Add Service
                </GlassButton>
              </Link>
            </GlassCard>
          )}

          {!loading && services.length > 0 && (
            <div className="grid gap-4 md:hidden mb-6">
              {services.map((service) => (
                <GlassCard key={service.service_id} className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--foreground)] mb-1">{service.title}</h3>
                      <p className="text-[var(--foreground-secondary)] text-sm mb-2">{service.category}</p>
                      <p className="text-[var(--foreground-secondary)] text-sm">
                        Provider: {service.company_name || service.provider_user_name || 'Not Assigned'}
                      </p>
                    </div>
                    <span className="rounded-2xl bg-[var(--primary)]/10 px-3 py-1 text-sm font-semibold text-[var(--primary)]">
                      ₹{Number(service.price).toFixed(0)}
                    </span>
                  </div>
                  <div className="mt-4 grid gap-2 text-sm text-[var(--foreground-secondary)]">
                    <div>Duration: {service.duration_minutes || 60} min</div>
                    <div>Status: {service.is_active ? 'Active' : 'Inactive'}</div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to={`/admin-services/edit/${service.service_id}`}>
                      <GlassButton variant="secondary" size="sm">
                        Edit
                      </GlassButton>
                    </Link>
                    <GlassButton
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(service.service_id)}
                    >
                      Deactivate
                    </GlassButton>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          <GlassCard className={`p-0 overflow-hidden ${!loading && services.length === 0 ? 'hidden' : ''}`}>
            {loading ? (
              <p className="p-8 text-[var(--foreground-secondary)]">Loading services...</p>
            ) : (
              <div className="hidden md:block overflow-x-auto no-scrollbar">
                <table className="min-w-[900px] w-full text-left">
                  <thead>
                    <tr className="border-b border-black/5">
                      {['ID', 'Service', 'Category', 'Provider', 'Price', 'Duration', 'Active', 'Actions'].map((heading) => (
                        <th key={heading} className="p-5 text-[var(--foreground-secondary)] font-medium">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((service) => (
                      <tr key={service.service_id} className="border-b border-black/5 hover:bg-white/40 transition-colors">
                        <td className="p-5">{service.service_id}</td>
                        <td className="p-5 font-semibold text-[var(--foreground)]">{service.title}</td>
                        <td className="p-5 text-[var(--foreground-secondary)]">{service.category}</td>
                        <td className="p-5 text-[var(--foreground-secondary)]">
                          {service.company_name || service.provider_user_name || 'Not Assigned'}
                        </td>
                        <td className="p-5 font-semibold">₹{Number(service.price).toFixed(0)}</td>
                        <td className="p-5 text-[var(--foreground-secondary)]">{service.duration_minutes || 60} min</td>
                        <td className="p-5">{service.is_active ? 'Yes' : 'No'}</td>
                        <td className="p-5">
                          <div className="flex flex-wrap gap-2">
                            <Link to={`/admin-services/edit/${service.service_id}`}>
                              <GlassButton variant="secondary" size="sm">
                                Edit
                              </GlassButton>
                            </Link>
                            <GlassButton
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(service.service_id)}
                            >
                              Deactivate
                            </GlassButton>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
