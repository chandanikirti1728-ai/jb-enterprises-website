import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ExternalLink,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { BRAND_INFO } from '../../data/products';

export const ContactView: React.FC = () => {
  const { showToast } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Order Enquiry',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Will the gold polish fade or turn black?',
      a: 'No. All J&B Enterprises imitation jewellery is coated with high-grade 24K/18K micron gold polish and electro-coat lacquer. Our stainless steel men’s jewellery uses advanced PVD vacuum plating which is 100% waterproof and sweat-resistant.'
    },
    {
      q: 'Is Cash on Delivery (COD) available?',
      a: 'Yes! We offer Cash on Delivery across 19,000+ PIN codes in India. You can inspect your parcel and pay either cash or scan UPI at your doorstep.'
    },
    {
      q: 'How long will delivery take?',
      a: 'Orders are dispatched within 24 hours from our Mumbai fulfillment hub. Metro cities receive delivery in 2-3 business days, and all other locations in 3-5 business days.'
    },
    {
      q: 'What is your return & exchange policy?',
      a: 'We provide a 7-day hassle-free exchange or replacement guarantee if your product arrives damaged, defective, or if you received an incorrect design.'
    },
    {
      q: 'Can I purchase your products on Meesho or Flipkart?',
      a: 'Yes! You can purchase directly on this official website for the highest discounts and exclusive designs, or visit our verified seller stores on Meesho and Flipkart.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setIsSubmitted(true);
    showToast('Your message has been sent to J&B Enterprises customer support!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D4AF37]/40 shadow-xs text-xs font-semibold text-[#8A7550]">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>We're Here to Help</span>
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
          Contact J&B Enterprises
        </h1>
        <p className="text-xs sm:text-sm text-stone-600">
          Have a question about product sizing, bridal styling, or order tracking? Reach out to our customer care team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-[#E8E0D4] shadow-xs space-y-6">
          <h2 className="font-serif-luxury text-xl font-bold text-[#1A1A1A]">
            Send Us a Direct Message
          </h2>

          {isSubmitted ? (
            <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-serif-luxury text-lg font-bold text-emerald-900">Message Received Successfully!</h3>
              <p className="text-xs text-emerald-700 max-w-md mx-auto">
                Thank you, <strong>{formData.name}</strong>. Our jewellery support executive will respond to <strong>{formData.email}</strong> or call you at <strong>+91 {formData.phone}</strong> within 2 to 4 business hours.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', subject: 'Order Enquiry', message: '' });
                }}
                className="mt-2 py-2 px-5 bg-[#1A1A1A] text-white text-xs font-bold rounded-xl"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-700">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  >
                    <option value="Order Enquiry">Order Tracking & Status</option>
                    <option value="Product Enquiry">Jewellery Material & Sizing Enquiry</option>
                    <option value="Bridal Customization">Bridal & Bulk Gifting</option>
                    <option value="Exchange">Exchange / Replacement Request</option>
                    <option value="Marketplace">Meesho / Flipkart Store Enquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can our jewellery experts assist you today?"
                  className="w-full bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl p-3.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-4 h-4 text-[#D4AF37]" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Contact Details & Support Info */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8E0D4] shadow-xs space-y-5">
            <h3 className="font-serif-luxury text-lg font-bold text-[#1A1A1A] border-b border-[#E8E0D4] pb-3">
              Corporate Office & Studio
            </h3>

            <div className="space-y-4 text-xs text-stone-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-900">J&B Enterprises</h4>
                  <p>{BRAND_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C5A059] flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900">Direct Helpline</h4>
                  <p>{BRAND_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C5A059] flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900">Email Address</h4>
                  <p>{BRAND_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#C5A059] flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900">Customer Support Hours</h4>
                  <p>Monday – Saturday: 10:00 AM – 7:30 PM IST</p>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Support Button */}
            <div className="pt-2">
              <a
                href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hi%20J%26B%20Enterprises,%20I%20have%20an%20enquiry`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <span>Chat on Official WhatsApp (+91 98200 12345)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Marketplaces Card */}
          <div className="bg-[#FAF7F2] p-6 rounded-3xl border border-[#E8E0D4] space-y-3">
            <h4 className="font-bold text-xs text-[#8A7550] uppercase tracking-wider">
              Marketplace Support
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              If you placed an order via Meesho or Flipkart, you can also manage your tracking and cancellations directly through their respective apps.
            </p>
            <div className="flex gap-2 pt-1">
              <a
                href={BRAND_INFO.marketplaces.meesho}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center text-xs font-bold bg-[#E80071]/10 text-[#E80071] rounded-xl border border-[#E80071]/30 hover:bg-[#E80071] hover:text-white transition-all"
              >
                Meesho Help
              </a>
              <a
                href={BRAND_INFO.marketplaces.flipkart}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center text-xs font-bold bg-[#2874F0]/10 text-[#2874F0] rounded-xl border border-[#2874F0]/30 hover:bg-[#2874F0] hover:text-white transition-all"
              >
                Flipkart Help
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* FAQs Accordion */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E0D4] space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            Frequently Asked Questions
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Answers to Common Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3 pt-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-[#E8E0D4] rounded-2xl overflow-hidden transition-all bg-[#FAF7F2]"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between font-bold text-xs sm:text-sm text-[#1A1A1A] hover:text-[#9E7B35] transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[#C5A059] transition-transform ${openFaqIndex === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaqIndex === idx && (
                <div className="px-5 pb-5 text-xs text-stone-600 leading-relaxed border-t border-[#E8E0D4]/60 pt-3 animate-in fade-in duration-150">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
