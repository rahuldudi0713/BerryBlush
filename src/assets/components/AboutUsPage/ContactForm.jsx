import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Loader2, CheckCircle2 } from 'lucide-react';

const ContactForm = () => {
  // 1. Set up state for the form fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  // 2. Set up state for the submission status
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'

  // 3. Handle input changes dynamically
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 4. Handle the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxJra_5mY0guH7OVfaEnAUTXBLcjJgKW8K2jx2RMp8fWdNU4_9SmgYYZqv3MpoX3Hochg/exec';

    // Format the data so Google Apps script can read it via e.parameter
    const formBody = new FormData();
    formBody.append('firstName', formData.firstName);
    formBody.append('lastName', formData.lastName);
    formBody.append('email', formData.email);
    formBody.append('message', formData.message);

    try {
      const response = await fetch(scriptURL, {
        method: 'POST',
        body: formBody,
      });

      if (response.ok) {
        setStatus('success');
        // Clear the form
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
        
        // Reset the success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  return (
    <section className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-300">
      
      {/* Contact Info Side */}
      <div className="w-full md:w-2/5 bg-linear-to-br from-pink-500 to-purple-600 p-10 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-3xl font-bold font-fancy mb-4">Get in Touch</h2>
          <p className="mb-10 text-pink-100 leading-relaxed">
            Have a question about an order, styling advice, or just want to say hi? We'd love to hear from you!
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full"><MapPin size={20} /></div>
              <p className="font-medium text-sm">KP2, Greater Noida, 231013</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full"><Phone size={20} /></div>
              <p className="font-medium text-sm">+91 9876543210</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full"><Mail size={20} /></div>
              <p className="font-medium text-sm">support@berryblush.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full md:w-3/5 p-10 lg:p-14">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-600 mb-2">First Name</label>
              {/* Added name, value, and onChange attributes */}
              <input 
                type="text" 
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" 
                placeholder="Aavya" 
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-600 mb-2">Last Name</label>
              <input 
                type="text" 
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" 
                placeholder="Srivastava" 
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-2">Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" 
              placeholder="rahul@example.com" 
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-2">Your Message</label>
            <textarea 
              rows="4" 
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all resize-none" 
              placeholder="How can we help you?"
            ></textarea>
          </div>

          {/* Error Message Display */}
          {status === 'error' && (
            <p className="text-red-500 text-sm font-medium">Something went wrong. Please try again.</p>
          )}

          {/* Dynamic Button State */}
          <button 
            type="submit" 
            disabled={status === 'loading' || status === 'success'}
            className={`w-full flex items-center justify-center gap-2 font-semibold py-4 rounded-xl transition-all shadow-lg cursor-pointer
              ${status === 'success' ? 'bg-green-500 text-white shadow-green-200' : 'bg-primary-dark text-white hover:bg-pink-600 shadow-pink-200'}
              ${status === 'loading' ? 'opacity-75 cursor-not-allowed' : ''}
            `}
          >
            {status === 'idle' && <><Send size={18} /> Send Message</>}
            {status === 'loading' && <><Loader2 size={18} className="animate-spin" /> Sending...</>}
            {status === 'success' && <><CheckCircle2 size={18} /> Message Sent!</>}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;