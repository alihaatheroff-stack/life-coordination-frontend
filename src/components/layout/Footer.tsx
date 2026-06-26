import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { title: "All Products", path: "/shop" },
      { title: "Featured Items", path: "/shop?featured=true" },
      { title: "My Cart", path: "/cart" },
    ],
    platform: [
      { title: "Dashboard", path: "/dashboard" },
      { title: "Life Balance", path: "/balance" },
      { title: "Bible Study", path: "/bible" },
      { title: "Community", path: "/community" },
    ],
    support: [
      { title: "AI Assistant", path: "/ai-assistant" },
      { title: "Find Instructors", path: "/instructors" },
      { title: "Integrations", path: "/platforms" },
    ],
    account: [
      { title: "Sign In", path: "/auth" },
      { title: "Register", path: "/auth" },
      { title: "My Account", path: "/dashboard" },
    ],
  };

  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">L</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Life Coordination</h3>
                <p className="text-xs opacity-80">Your Complete Platform</p>
              </div>
            </div>
            <p className="text-sm opacity-80 mb-4 max-w-sm">
              Integrate your life with our comprehensive platform. Shop, learn, connect, 
              and grow with Life Coordination - your all-in-one solution.
            </p>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="font-semibold mb-2 text-sm">Stay Connected</h4>
              <div className="flex gap-2">
                <Input
                  placeholder="Your email address"
                  className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50"
                />
                <Button size="icon" className="flex-shrink-0">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-all"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-all"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-all"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-80">
              © {currentYear} Life Coordination. All rights reserved.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 hover:text-primary transition-all"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 hover:text-primary transition-all"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 hover:text-primary transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 hover:text-primary transition-all"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <Link to="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                Privacy Policy
              </Link>
              <Link to="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};