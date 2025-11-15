// app/contact/page.tsx

export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-12 lg:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-dark-charcoal mb-4">
            Book Free Consultation
          </h1>
          <p className="text-lg text-dark-charcoal/70">
            Get expert advice from our team. Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="bg-background-light rounded-xl border border-gray-200 p-8">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-dark-charcoal mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-dark-charcoal mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-dark-charcoal mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="+91 9876543210"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-dark-charcoal mb-2">
                  Service of Interest
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="company-registration">Company Registration</option>
                  <option value="gst-registration">GST Registration</option>
                  <option value="trademark">Trademark Registration</option>
                  <option value="compliance">Annual Compliance</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-dark-charcoal mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <div className="flex items-start">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor="consent" className="ml-2 text-sm text-dark-charcoal/70">
                I agree to receive communications about my consultation request and understand that my information will be handled according to the privacy policy.
              </label>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Submit Request
            </button>
          </form>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-background-light rounded-lg border border-gray-200">
            <span className="material-symbols-outlined text-4xl text-primary mb-3">
              call
            </span>
            <h3 className="font-semibold text-dark-charcoal mb-2">Call Us</h3>
            <p className="text-sm text-dark-charcoal/70">+91 1800-XXX-XXXX</p>
          </div>

          <div className="text-center p-6 bg-background-light rounded-lg border border-gray-200">
            <span className="material-symbols-outlined text-4xl text-primary mb-3">
              mail
            </span>
            <h3 className="font-semibold text-dark-charcoal mb-2">Email Us</h3>
            <p className="text-sm text-dark-charcoal/70">support@corporate.com</p>
          </div>

          <div className="text-center p-6 bg-background-light rounded-lg border border-gray-200">
            <span className="material-symbols-outlined text-4xl text-primary mb-3">
              schedule
            </span>
            <h3 className="font-semibold text-dark-charcoal mb-2">Business Hours</h3>
            <p className="text-sm text-dark-charcoal/70">Mon-Sat: 9 AM - 6 PM</p>
          </div>
        </div>
      </div>
    </main>
  );
}
