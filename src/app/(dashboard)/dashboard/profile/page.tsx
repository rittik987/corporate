// app/(dashboard)/dashboard/profile/page.tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useMutation } from '@tanstack/react-query';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  // TODO: Implement update profile API
  const updateProfile = useMutation({
    mutationFn: async (data: typeof formData) => {
      // API call to update profile
      console.log('Update profile:', data);
      return data;
    },
    onSuccess: () => {
      setIsEditing(false);
      // Show success message
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile.mutate(formData);
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-charcoal">Profile</h1>
        <p className="mt-2 text-dark-charcoal/70">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-teal-primary/10 rounded-full flex items-center justify-center text-3xl font-bold text-teal-primary">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark-charcoal">{user?.name}</h2>
            <p className="text-dark-charcoal/70">{user?.email}</p>
          </div>
        </div>

        {!isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-charcoal/70 mb-1">
                Full Name
              </label>
              <p className="text-dark-charcoal">{user?.name || 'Not provided'}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-charcoal/70 mb-1">
                Email Address
              </label>
              <p className="text-dark-charcoal">{user?.email || 'Not provided'}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-charcoal/70 mb-1">
                Phone Number
              </label>
              <p className="text-dark-charcoal">{user?.phone || 'Not provided'}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-charcoal/70 mb-1">
                Account Type
              </label>
              <p className="text-dark-charcoal capitalize">{user?.role || 'Client'}</p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-2 bg-teal-primary text-white rounded-lg hover:bg-teal-primary/90"
              >
                Edit Profile
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-charcoal mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-charcoal mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary"
                required
                disabled
              />
              <p className="text-xs text-dark-charcoal/70 mt-1">
                Email cannot be changed
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-charcoal mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={updateProfile.isPending}
                className="px-6 py-2 bg-teal-primary text-white rounded-lg hover:bg-teal-primary/90 disabled:opacity-50"
              >
                {updateProfile.isPending ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: user?.name || '',
                    email: user?.email || '',
                    phone: user?.phone || '',
                  });
                }}
                className="px-6 py-2 border border-gray-300 text-dark-charcoal rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Account Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-dark-charcoal mb-4">
          Account Actions
        </h3>
        
        <div className="space-y-3">
          <button
            onClick={handleLogout}
            className="w-full px-6 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">logout</span>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
