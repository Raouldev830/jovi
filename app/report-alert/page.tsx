'use client';

import Navigation from '@/components/Navigation';
import { AlertCircle, Send, MapPin, Phone, MessageSquare } from 'lucide-react';
import { useState } from 'react';

type AlertType = 'missing-child' | 'suspicious' | 'trafficking' | 'abuse' | 'other';

export default function ReportAlert() {
  const [formData, setFormData] = useState({
    alertType: 'suspicious' as AlertType,
    description: '',
    location: '',
    contactPhone: '',
    evidence: '' as File | null,
    anonymous: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('[v0] Alert submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        alertType: 'suspicious',
        description: '',
        location: '',
        contactPhone: '',
        evidence: null,
        anonymous: false,
      });
    }, 3000);
  };

  const alertTypes = [
    { value: 'missing-child', label: 'Missing Child' },
    { value: 'suspicious', label: 'Suspicious Activity' },
    { value: 'trafficking', label: 'Trafficking Alert' },
    { value: 'abuse', label: 'Abuse Report' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <AlertCircle className="w-8 h-8 text-destructive" />
              Report Safety Alert
            </h1>
            <p className="text-muted-foreground mt-2">
              Quickly report any safety concerns. Your information helps protect children in our community.
            </p>
          </div>

          {/* Form */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                {/* Alert Type */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">Alert Type *</label>
                  <select
                    name="alertType"
                    value={formData.alertType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {alertTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">Detailed Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Provide as much detail as possible to help us respond effectively..."
                    rows={5}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>

                {/* Location */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">Location *</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Street, area, or landmark..."
                      required
                      className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <button
                      type="button"
                      className="px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                      <MapPin className="w-4 h-4" />
                      Use GPS
                    </button>
                  </div>
                </div>

                {/* Contact */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">Contact Number</label>
                  <input
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    placeholder="+237 XXX XXX XXX"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Leave blank to report anonymously</p>
                </div>

                {/* Anonymous Toggle */}
                <div className="mb-6 flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="anonymous"
                    name="anonymous"
                    checked={formData.anonymous}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded border-border"
                  />
                  <label htmlFor="anonymous" className="text-sm font-medium text-foreground">
                    Report anonymously
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-lg bg-destructive text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Alert
                </button>
              </div>
            </form>
          ) : (
            /* Success Message */
            <div className="bg-card rounded-lg border-2 border-primary shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Alert Submitted!</h2>
              <p className="text-muted-foreground mb-4">
                Thank you for reporting this safety concern. Our team will review your alert immediately.
              </p>
              <p className="text-sm text-muted-foreground">
                {formData.anonymous ? (
                  <>You reported anonymously. Your identity is protected.</>
                ) : (
                  <>We may contact you at {formData.contactPhone} for follow-up information.</>
                )}
              </p>
            </div>
          )}

          {/* Info Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                Emergency Hotline
              </h3>
              <p className="text-sm text-foreground">
                For immediate danger, call <span className="font-bold">911</span> or your local emergency number.
              </p>
            </div>

            <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4">
              <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-secondary" />
                SMS Reporting
              </h3>
              <p className="text-sm text-foreground">
                Text your alert to <span className="font-bold">+237 XXX XXX</span> for SMS-only access.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
