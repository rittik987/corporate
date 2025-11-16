export default function ProfileSettingsPage() {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="font-poppins text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl">Profile & Settings</h1>
        </div>
        <div className="space-y-8">
          <div className="overflow-hidden rounded-lg bg-white shadow-md">
            <div className="border-b border-gray-200 bg-gray-50/50 px-6 py-4">
              <h2 className="font-poppins text-lg font-semibold text-gray-800">Personal Information</h2>
              <p className="mt-1 text-sm text-gray-600">Update your personal details here.</p>
            </div>
            <div className="p-6">
              <form className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700" htmlFor="name">Full Name</label>
                    <input className="form-input mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary" id="name" type="text" value="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email Address</label>
                    <input className="form-input mt-1 block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm focus:border-primary focus:ring-primary" disabled id="email" type="email" value="john.doe@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700" htmlFor="phone">Phone Number</label>
                  <input className="form-input mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary" id="phone" type="tel" value="+1 (555) 123-4567" />
                </div>
                <div className="flex justify-end">
                  <button className="flex h-10 items-center justify-center gap-2 rounded-md bg-secondary-accent px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90" type="submit">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg bg-white shadow-md">
            <div className="border-b border-gray-200 bg-gray-50/50 px-6 py-4">
              <h2 className="font-poppins text-lg font-semibold text-gray-800">Password Management</h2>
              <p className="mt-1 text-sm text-gray-600">Change your password. Make sure it's a strong one.</p>
            </div>
            <div className="p-6">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700" htmlFor="current_password">Current Password</label>
                  <input className="form-input mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary" id="current_password" type="password" />
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700" htmlFor="new_password">New Password</label>
                    <input className="form-input mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary" id="new_password" type="password" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700" htmlFor="confirm_password">Confirm New Password</label>
                    <input className="form-input mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary" id="confirm_password" type="password" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="flex h-10 items-center justify-center gap-2 rounded-md bg-secondary-accent px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90" type="submit">Update Password</button>
                </div>
              </form>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg bg-white shadow-md">
            <div className="border-b border-gray-200 bg-gray-50/50 px-6 py-4">
              <h2 className="font-poppins text-lg font-semibold text-gray-800">Notification Preferences</h2>
              <p className="mt-1 text-sm text-gray-600">Manage how you receive notifications from us.</p>
            </div>
            <div className="divide-y divide-gray-200 p-6">
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium text-gray-800">Email Notifications</p>
                  <p className="text-sm text-gray-600">Receive important updates and reminders via email.</p>
                </div>
                <div className="relative inline-block w-10 select-none align-middle transition duration-200 ease-in">
                  <input checked className="toggle-checkbox absolute block h-6 w-6 cursor-pointer rounded-full border-4 border-gray-300 bg-white appearance-none" id="email-toggle" name="email-toggle" type="checkbox" />
                  <label className="toggle-label block h-6 cursor-pointer overflow-hidden rounded-full bg-gray-300" htmlFor="email-toggle"></label>
                </div>
              </div>
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium text-gray-800">In-App Notifications</p>
                  <p className="text-sm text-gray-600">Get notified directly within the application.</p>
                </div>
                <div className="relative inline-block w-10 select-none align-middle transition duration-200 ease-in">
                  <input checked className="toggle-checkbox absolute block h-6 w-6 cursor-pointer rounded-full border-4 border-gray-300 bg-white appearance-none" id="inapp-toggle" name="inapp-toggle" type="checkbox" />
                  <label className="toggle-label block h-6 cursor-pointer overflow-hidden rounded-full bg-gray-300" htmlFor="inapp-toggle"></label>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border-2 border-red-200 bg-white shadow-md">
            <div className="border-b border-red-200 bg-red-50/50 px-6 py-4">
              <h2 className="font-poppins text-lg font-semibold text-red-800">Account Deactivation</h2>
              <p className="mt-1 text-sm text-red-600">Be careful, this action is not reversible.</p>
            </div>
            <div className="p-6">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-600">If you deactivate your account, you will lose all your data.</p>
                <button className="h-10 shrink-0 rounded-md bg-red-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-red-700" type="button">Deactivate Account</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }