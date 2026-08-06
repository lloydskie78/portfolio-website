'use client';

import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { useState } from 'react';
import SectionHeading from './SectionHeading';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://formspree.io/f/xqabpqaq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'alcantaralloydgene@gmail.com',
      href: 'mailto:alcantaralloydgene@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+63 976 118 0334',
      href: 'tel:+639761180334',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Davao City, Philippines',
      href: undefined,
    },
    {
      icon: Clock,
      label: 'Availability',
      value: 'Mon – Fri, 9AM – 6PM PST',
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="py-16">
      <SectionHeading index="05" title="contact" />

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="leading-relaxed text-muted">
            I&apos;m passionate about creating innovative software solutions and would love to
            discuss how I can help bring your project to life. Whether you need a full-stack
            developer or want to collaborate on something exciting, don&apos;t hesitate to
            reach out.
          </p>

          <div className="mt-6 divide-y divide-border border-t border-border">
            {contactInfo.map((info) => {
              const content = (
                <div className="flex items-center gap-4 py-4">
                  <info.icon size={18} className="shrink-0 text-muted" />
                  <div>
                    <p className="section-num uppercase">{info.label}</p>
                    <p className="text-sm">{info.value}</p>
                  </div>
                </div>
              );
              return info.href ? (
                <a key={info.label} href={info.href} className="block transition-colors hover:text-ink">
                  {content}
                </a>
              ) : (
                <div key={info.label}>{content}</div>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card p-6">
          {submitStatus === 'success' && (
            <div className="mb-6 border border-border p-3 text-sm text-muted">
              Thank you! Your message has been sent successfully. I&apos;ll get back to you soon.
            </div>
          )}
          {submitStatus === 'error' && (
            <div className="mb-6 border border-border p-3 text-sm text-muted">
              Sorry, there was an error sending your message. Please try again or contact me directly.
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="section-num mb-2 block uppercase">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full border border-border bg-paper px-3 py-2 text-sm text-ink placeholder-subtle outline-none transition-colors focus:border-ink"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="section-num mb-2 block uppercase">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full border border-border bg-paper px-3 py-2 text-sm text-ink placeholder-subtle outline-none transition-colors focus:border-ink"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="subject" className="section-num mb-2 block uppercase">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
              className="w-full border border-border bg-paper px-3 py-2 text-sm text-ink placeholder-subtle outline-none transition-colors focus:border-ink"
              placeholder="Project Discussion"
            />
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="section-num mb-2 block uppercase">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={5}
              className="w-full resize-y border border-border bg-paper px-3 py-2 text-sm text-ink placeholder-subtle outline-none transition-colors focus:border-ink"
              placeholder="Tell me about your project..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`btn btn-solid mt-6 w-full text-sm ${isSubmitting ? 'cursor-not-allowed opacity-70' : ''}`}
          >
            <Send size={14} />
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>

          <p className="mt-4 text-center text-xs text-subtle">
            I typically respond within 24 hours
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
