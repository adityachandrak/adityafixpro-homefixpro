import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Menu } from 'lucide-react';
import API from '../api/api';
import { AdminSidebar } from '../components/AdminSidebar';
import { GlassButton } from '../components/GlassButton';
import { GlassCard } from '../components/GlassCard';
import { GlassInput } from '../components/GlassInput';
import { Navbar } from '../components/Navbar';

type Provider = {
  provider_id: number;
  name: string;
  company_name?: string;
  skill_category?: string;
};

const categories = ['AC Repair', 'Cleaning', 'Electrician', 'Plumbing', 'Painting', 'Appliance Repair'];

export function AdminServiceFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    price: '',
    duration_minutes: '60',
    provider_id: '',
    image_url: '',
    is_active: true,
  });

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const response = await API.get('/admin/providers');
        setProviders(response.data.providers || []);
      } catch (providersError: any) {
        setError(providersError.response?.data?.message || 'Failed to load providers.');
      }
    };

    const fetchServiceDetails = async () => {
      if (!isEditMode) {
        return;
      }

      try {
        const response = await API.get(`/services/${id}`);
        const service = response.data.service;
        setFormData({
          title: service.title || '',
          category: service.category || '',
          description: service.description || '',
          price: service.price || '',
          duration_minutes: String(service.duration_minutes || 60),
          provider_id: service.provider_id ? String(service.provider_id) : '',
          image_url: service.image_url || '',
          is_active: service.is_active === 1 || service.is_active === true,
        });
      } catch (serviceError: any) {
        setError(serviceError.response?.data?.message || 'Failed to load service.');
      }
    };

    fetchProviders();
    fetchServiceDetails();
  }, [id, isEditMode]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Service title is required.');
      return;
    }

    if (!formData.category.trim()) {
      setError('Category is required.');
      return;
    }

    if (!formData.price || Number(formData.price) <= 0) {
      setError('Valid price is required.');
      return;
    }

    if (!formData.provider_id) {
      setError('Please assign a provider.');
      return;
    }

    const payload = {
      title: formData.title,
      category: formData.category,
      description: formData.description,
      price: Number(formData.price),
      duration_minutes: Number(formData.duration_minutes),
      provider_id: Number(formData.provider_id),
      image_url: formData.image_url,
      is_active: formData.is_active,
    };

    try {
      if (isEditMode) {
        await API.put(`/services/${id}`, payload);
      } else {
        await API.post('/services', payload);
      }

      navigate('/admin-services');
    } catch (saveError: any) {
      setError(saveError.response?.data?.message || 'Failed to save service.');
    }
  };

  return (
    <div className="admin-page min-h-screen relative overflow-x-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="dashboard" onMenuClick={() => setSidebarOpen(true)} />
      <AdminSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="admin-content lg:pl-64 pt-24 p-4 lg:p-8 relative z-10 min-w-0">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden mb-4 inline-flex w-fit items-center gap-2 px-4 py-3 rounded-2xl glass text-[var(--foreground)]"
            >
              <Menu className="w-5 h-5" />
              Menu
            </button>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-2">
              {isEditMode ? 'Edit Service' : 'Add New Service'}
            </h1>
            <p className="text-[var(--foreground-secondary)] text-base sm:text-lg">
              Assign provider, set cost, duration and service details.
            </p>
          </div>

          <GlassCard className="p-5 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <GlassInput
                label="Service Title"
                value={formData.title}
                onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                placeholder="AC Repair Premium"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(event) => setFormData({ ...formData, category: event.target.value })}
                    className="w-full px-4 py-3 rounded-2xl glass-button text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-2">Assign Provider</label>
                  <select
                    value={formData.provider_id}
                    onChange={(event) => setFormData({ ...formData, provider_id: event.target.value })}
                    className="w-full px-4 py-3 rounded-2xl glass-button text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                  >
                    <option value="">Select Provider</option>
                    {providers.map((provider) => (
                      <option key={provider.provider_id} value={provider.provider_id}>
                        {provider.company_name || provider.name} - {provider.skill_category || 'General'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(event) => setFormData({ ...formData, description: event.target.value })}
                  placeholder="Describe what is included in this service"
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl glass-button text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassInput
                  label="Service Cost / Price ₹"
                  type="number"
                  value={formData.price}
                  onChange={(event) => setFormData({ ...formData, price: event.target.value })}
                  placeholder="1999"
                />
                <GlassInput
                  label="Duration Minutes"
                  type="number"
                  value={formData.duration_minutes}
                  onChange={(event) => setFormData({ ...formData, duration_minutes: event.target.value })}
                  placeholder="90"
                />
              </div>

              <GlassInput
                label="Image URL Optional"
                value={formData.image_url}
                onChange={(event) => setFormData({ ...formData, image_url: event.target.value })}
                placeholder="https://example.com/ac-repair.jpg"
              />

              <label className="flex items-center gap-3 text-[var(--foreground)]">
                <input
                  type="checkbox"
                  checked={formData.is_active}
                  onChange={(event) => setFormData({ ...formData, is_active: event.target.checked })}
                  className="w-4 h-4 rounded"
                />
                Service Active
              </label>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                <GlassButton
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => navigate('/admin-services')}
                >
                  Cancel
                </GlassButton>
                <GlassButton type="submit" variant="primary" size="lg" className="flex-1">
                  {isEditMode ? 'Update Service' : 'Create Service'}
                </GlassButton>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
