import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const quickLinks = [
    { name: 'MD Tables', href: '/catalogue?category=tables' },
    { name: 'Conference Tables', href: '/catalogue?category=tables' },
    { name: 'Workstations', href: '/catalogue?category=tables' },
    { name: 'Premium Chairs', href: '/catalogue?category=office-chairs' },
    { name: 'Storage Systems', href: '/catalogue?category=storage-systems' },
  ];

  const services = [
    { name: 'Custom Design', href: '#' },
    { name: 'Installation', href: '#' },
    { name: 'Consultation', href: '#' },
    { name: 'Extensive Collection', href: '/catalogue' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Cookie Policy', href: '/cookie-policy' },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="block">
              <Image
                src="/bglogo3.png"
                alt="RhinoDesk Logo"
                width={180}
                height={45}
                className="h-12 w-auto object-contain -ml-4"
              />
            </Link>
            <p className="text-xs leading-relaxed text-white/80">
              Your one-stop solution for all office furniture needs. From ergonomic chairs to functional desks, we offer a wide range of quality office essentials.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs text-white/80 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="text-xs text-white/80 hover:text-primary transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Contact Us</h4>
            <div className="space-y-3 text-xs text-white/80">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4" />
                <a href="tel:+917416157474" className="hover:text-primary">
                  +91 7416157474
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4" />
                <a href="mailto:team@rhinodeskfurniture.com" className="hover:text-primary">
                  team@rhinodeskfurniture.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="h-4 w-4" />
                 <a
                  href="https://wa.me/7416157474"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  WhatsApp Support
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  Hyderabad, Telangana
                  <br />
                  India.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 flex flex-col md:flex-row justify-between items-center border-t border-white/20">
          <p className="text-xs text-white/60 text-center md:text-left">
            © {new Date().getFullYear()} RhinoDesk. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
             <Link href="/admin" className="text-xs text-white/60 hover:text-primary transition-colors">
                Admin
              </Link>
            {legalLinks.map((item) => (
              <Link key={item.name} href={item.href} className="text-xs text-white/60 hover:text-primary transition-colors">
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
