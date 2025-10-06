import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { X, Instagram, Send, Facebook, Phone, Mail } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  accentColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
}

export function ContactModal({ isOpen, onClose, accentColor = 'purple' }: ContactModalProps) {
  const [formData, setFormData] = useState({
    preferredContact: '',
    socialHandle: '',
    phone: '',
    email: '',
    message: ''
  });

  // Debug log
  console.log('ContactModal render - isOpen:', isOpen);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Contact form submitted:', formData);
    // You would typically send this data to your backend
    onClose();
    // Reset form
    setFormData({
      preferredContact: '',
      socialHandle: '',
      phone: '',
      email: '',
      message: ''
    });
  };

  const getContactIcon = () => {
    switch (formData.preferredContact) {
      case 'instagram':
        return <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-pink-glow" />;
      case 'telegram':
        return <Send className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-blue-glow" />;
      case 'facebook':
        return <Facebook className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-blue-glow" />;
      default:
        return null;
    }
  };

  const getContactPlaceholder = () => {
    switch (formData.preferredContact) {
      case 'instagram':
        return 'Your Instagram handle (e.g., @username)';
      case 'telegram':
        return 'Your Telegram username (e.g., @username)';
      case 'facebook':
        return 'Your Facebook profile URL or username';
      default:
        return 'Enter your contact information';
    }
  };

  const getContactBorderColor = () => {
    switch (formData.preferredContact) {
      case 'instagram':
        return 'border-pink-200 focus:border-pink-400';
      case 'telegram':
        return 'border-blue-200 focus:border-blue-400';
      case 'facebook':
        return 'border-blue-200 focus:border-blue-400';
      default:
        return 'border-gray-200 focus:border-purple-400';
    }
  };

  // If not open, don't render anything
  if (!isOpen) return null;

  return (
    <>
      {/* Custom modal overlay */}
      <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[100] flex items-center justify-center">
        <div className="glass-card glass-card-white rounded-2xl p-0 max-w-md w-full mx-4 border-none shadow-2xl">
          {/* Header with Exit Button */}
          <div className="flex flex-row items-center justify-between p-6 pb-4 space-y-0">
            <div className="flex-1">
              <h2 className="text-xl text-theme-primary mb-1">Build with us.</h2>
              <p className="text-theme-secondary text-sm">
                Let's collaborate and create something amazing together.
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 glass-card glass-card-pink rounded-full flex items-center justify-center transition-all duration-200 group hover:scale-110 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-pink-glow group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
            {/* Best Contact Method Selection */}
            <div className="space-y-2">
              <Label className="text-theme-primary text-sm">Preferred social media contact *</Label>
              <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange('preferredContact', value)}>
                <SelectTrigger className="glass-card border-gray-200 focus:border-purple-400 text-sm h-10">
                  <SelectValue placeholder="Select your preferred social media" />
                </SelectTrigger>
                <SelectContent className="glass-card border-gray-200">
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="telegram">Telegram</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Dynamic Social Media Input */}
            {formData.preferredContact && (
              <div className="space-y-2">
                <Label className="text-theme-primary text-sm">
                  {formData.preferredContact.charAt(0).toUpperCase() + formData.preferredContact.slice(1)} Handle *
                </Label>
                <div className="relative">
                  {getContactIcon()}
                  <Input
                    type="text"
                    placeholder={getContactPlaceholder()}
                    value={formData.socialHandle}
                    onChange={(e) => handleInputChange('socialHandle', e.target.value)}
                    className={`pl-10 glass-card text-sm h-10 ${getContactBorderColor()}`}
                    required
                  />
                </div>
              </div>
            )}

            {/* Required Contact Information */}
            <div className="space-y-3">
              <Label className="text-theme-primary text-sm">Required Contact Information</Label>
              
              {/* Phone */}
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-emerald-glow" />
                <Input
                  type="tel"
                  placeholder="Phone number *"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="pl-10 glass-card border-emerald-200 focus:border-emerald-400 text-sm h-10"
                  required
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-glow" />
                <Input
                  type="email"
                  placeholder="Email address *"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="pl-10 glass-card border-purple-200 focus:border-purple-400 text-sm h-10"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label className="text-theme-primary text-sm">Tell us about your collaboration idea *</Label>
              <Textarea
                placeholder="Describe your project, what you're looking to build, or how we can work together..."
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                className="glass-card border-gray-200 focus:border-purple-400 text-sm min-h-[80px] resize-none"
                rows={4}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                className={`w-full btn-${accentColor} btn-glass text-white shadow-lg transition-all duration-300 h-10`}
                disabled={!formData.preferredContact || !formData.socialHandle || !formData.phone || !formData.email || !formData.message}
              >
                Send Message
              </Button>
            </div>
          </form>

          {/* Footer */}
          <div className="px-6 pb-6 pt-0">
            <p className="text-xs text-theme-muted text-center">
              We'll get back to you within 24 hours. Let's build the future together! 🚀
            </p>
          </div>
        </div>
      </div>
    </>
  );
}