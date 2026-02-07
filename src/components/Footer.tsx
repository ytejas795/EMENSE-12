import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Youtube, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { name: "For Him", path: "/for-him" },
      { name: "For Her", path: "/for-her" },
      { name: "Couples", path: "/couples" },
      { name: "Traditional", path: "/traditional" },
      { name: "Devotees", path: "/devotees" },
      { name: "Bestsellers", path: "/bestsellers" },
    ],
    company: [
      { name: "About Us", path: "/about" },
      { name: "Contact Us", path: "/contact" },
      { name: "Gifting Ideas", path: "/gifting" },
    ],
    policies: [
      { name: "Shipping Policy", path: "/policies/shipping" },
      { name: "Return Policy", path: "/policies/returns" },
      { name: "Privacy Policy", path: "/policies/privacy" },
      { name: "Terms & Conditions", path: "/policies/terms" },
    ],
  };

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <h3 className="font-display text-3xl font-bold">EMENSE</h3>
            </Link>
            <p className="text-primary-foreground/70 mb-6 max-w-sm leading-relaxed">
              The essence of love. We don't just create jewellery; we craft emotions, memories, and moments that last forever.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Youtube, href: "#" },
              ].map((social, index) => (
                <a key={index} href={social.href} className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.path}><Link to={link.path} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}><Link to={link.path} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Policies</h4>
            <ul className="space-y-3">
              {footerLinks.policies.map((link) => (
                <li key={link.path}><Link to={link.path} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60 text-center md:text-left">
            © {currentYear} EMENSE. All rights reserved. Made with <Heart className="inline h-4 w-4 text-rose fill-rose animate-heart-beat" /> in India
          </p>
          <p className="text-sm text-primary-foreground/60 italic font-display">"Because every emotion deserves expression"</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
