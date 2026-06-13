import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Navbar } from '../components/Navbar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { Search, SlidersHorizontal, Star, Clock, MapPin } from 'lucide-react';
import API from '../api/api';

type Service = {
  service_id: number;
  title: string;
  category: string;
  description: string;
  price: number | string;
  duration_minutes: number;
  company_name?: string;
  provider_user_name?: string;
  average_rating?: number | string;
  total_reviews?: number;
};

export function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);
  const [priceRange, setPriceRange] = useState(5000);
  const [minRating, setMinRating] = useState(0);
  const [availableToday, setAvailableToday] = useState(false);
  const [sortBy, setSortBy] = useState('popular');
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['All', 'AC Repair', 'Electrician', 'Plumbing', 'Cleaning', 'Painting', 'Appliance Repair'];

  useEffect(() => {
    const fetchServices = async () => {
      setIsLoading(true);

      try {
        const response = await API.get('/services');
        setServices(response.data.services || []);
      } catch (error) {
        console.error('Failed to fetch services', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleCategoryChange = (category: string) => {
    if (category === 'All') {
      setSelectedCategories(['All']);
    } else {
      const newCategories = selectedCategories.includes(category)
        ? selectedCategories.filter(c => c !== category)
        : [...selectedCategories.filter(c => c !== 'All'), category];

      setSelectedCategories(newCategories.length === 0 ? ['All'] : newCategories);
    }
  };

  const filteredServices = useMemo(() => {
    let filtered = services;

    if (searchQuery) {
      filtered = filtered.filter(service =>
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (service.company_name || '').toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (!selectedCategories.includes('All')) {
      filtered = filtered.filter(service =>
        selectedCategories.includes(service.category)
      );
    }

    filtered = filtered.filter(service => Number(service.price) <= priceRange);

    if (minRating > 0) {
      filtered = filtered.filter(service => Number(service.average_rating || 0) >= minRating);
    }

    if (availableToday) {
      filtered = filtered.filter(Boolean);
    }

    const sorted = [...filtered];
    if (sortBy === 'rating') {
      sorted.sort((a, b) => Number(b.average_rating || 0) - Number(a.average_rating || 0));
    } else if (sortBy === 'price-low') {
      sorted.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price-high') {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return sorted;
  }, [searchQuery, selectedCategories, priceRange, minRating, availableToday, sortBy, services]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="landing" />

      <div className="pt-32 pb-20 px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold text-[var(--foreground)] mb-4">Browse Services</h1>
            <p className="text-xl text-[var(--foreground-secondary)]">Find the perfect professional for your needs</p>
          </div>

          {/* Search Bar */}
          <GlassCard className="p-6 mb-8">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--foreground-muted)]" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 px-4 py-3 rounded-2xl glass text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                />
              </div>
              <GlassButton variant="secondary" size="md">
                <SlidersHorizontal className="w-5 h-5" />
                Filters
              </GlassButton>
            </div>
          </GlassCard>

          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <div className="hidden lg:block w-80">
              <GlassCard className="p-6 sticky top-28">
                <h3 className="text-[var(--foreground)] font-semibold mb-4">Filters</h3>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="text-[var(--foreground-secondary)] text-sm font-medium mb-3">Category</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded cursor-pointer"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryChange(category)}
                        />
                        <span className="text-[var(--foreground-secondary)]">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="text-[var(--foreground-secondary)] text-sm font-medium mb-3">Price Range</h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full cursor-pointer"
                    />
                    <div className="flex justify-between text-[var(--foreground-secondary)] text-sm">
                      <span>₹0</span>
                      <span>₹{priceRange}+</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-6">
                  <h4 className="text-[var(--foreground-secondary)] text-sm font-medium mb-3">Minimum Rating</h4>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                      <label key={rating} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          className="w-4 h-4 cursor-pointer"
                          checked={minRating === rating}
                          onChange={() => setMinRating(rating)}
                        />
                        <div className="flex gap-1">
                          {Array.from({ length: rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                        <span className="text-[var(--foreground-secondary)]">& up</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h4 className="text-[var(--foreground-secondary)] text-sm font-medium mb-3">Availability</h4>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded cursor-pointer"
                      checked={availableToday}
                      onChange={(e) => setAvailableToday(e.target.checked)}
                    />
                    <span className="text-[var(--foreground-secondary)]">Available Today</span>
                  </label>
                </div>
              </GlassCard>
            </div>

            {/* Services Grid */}
            <div className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-[var(--foreground-secondary)]">
                  {isLoading ? 'Loading services...' : `${filteredServices.length} services found`}
                </p>
                <select
                  className="glass px-4 py-2 rounded-xl text-[var(--foreground)] cursor-pointer"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Lowest Price</option>
                  <option value="price-high">Highest Price</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredServices.map((service) => (
                  <Link key={service.service_id} to={`/service/${service.service_id}`}>
                    <GlassCard hover className="p-0 overflow-hidden h-full">
                      <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-6xl">
                        {service.category === 'Cleaning' ? '✨' : service.category === 'Electrician' ? '⚡' : service.category === 'Plumbing' ? '💧' : service.category === 'Painting' ? '🎨' : '🔧'}
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="text-[var(--foreground)] font-semibold mb-1">{service.title}</h3>
                            <p className="text-[var(--foreground-secondary)] text-sm">
                              {service.company_name || service.provider_user_name || 'AdityaFixPro Provider'}
                              {service.company_name && service.provider_user_name ? ` · ${service.provider_user_name}` : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-4">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span className="text-[var(--foreground)] font-medium">{Number(service.average_rating || 0).toFixed(1)}</span>
                          <span className="text-[var(--foreground-muted)] text-sm">({service.total_reviews || 0})</span>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-[var(--foreground-secondary)] text-sm">
                            <Clock className="w-4 h-4" />
                            {Math.round(service.duration_minutes / 60 * 10) / 10} hours
                          </div>
                          <div className="flex items-center gap-2 text-[var(--foreground-secondary)] text-sm">
                            <MapPin className="w-4 h-4" />
                            Nearby
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                          <span className="text-2xl font-bold text-[var(--foreground)]">₹{Number(service.price).toFixed(0)}</span>
                          <GlassButton variant="primary" size="sm">
                            Book Now
                          </GlassButton>
                        </div>
                      </div>
                    </GlassCard>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2 mt-12">
                <GlassButton variant="outline" size="sm">Previous</GlassButton>
                {[1, 2, 3, 4, 5].map((page) => (
                  <GlassButton
                    key={page}
                    variant={page === 1 ? 'primary' : 'secondary'}
                    size="sm"
                  >
                    {page}
                  </GlassButton>
                ))}
                <GlassButton variant="outline" size="sm">Next</GlassButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
