"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { type Category } from "@/lib/types";
import { getCategories } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Header() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    async function loadCategories() {
      const fetchedCategories = await getCategories();
      setCategories(fetchedCategories);
    }
    loadCategories();
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    router.push(`/catalogue?category=${encodeURIComponent(categoryId)}`);
    setIsMobileMenuOpen(false);
  };

  const handleCatalogClick = () => {
    router.push("/catalogue");
    setIsMobileMenuOpen(false);
  };

  const handleContactClick = () => {
    if (pathname === "/") {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#contact");
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setVisible(false);
        } else {
          setVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar);
      return () => {
        window.removeEventListener("scroll", controlNavbar);
      };
    }
  }, [lastScrollY]);

  // Effect to handle scrolling to contact section when navigating from another page
  useEffect(() => {
    if (pathname === "/" && window.location.hash === "#contact") {
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [pathname]);

  return (
    <>
      <div
        className={cn(
          "sticky top-0 z-50 font-body transition-transform duration-300",
          visible ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <header
          className="border-b border-border/50 backdrop-blur-sm bg-background/95"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Desktop Layout */}
            <div className="hidden lg:flex items-center justify-between h-20">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Link
                  href="/"
                  className="hover:opacity-80 transition-opacity flex items-center"
                >
                  <Image
                    src="/bglogo3.png"
                    alt="RhinoDesk Logo"
                    width={150}
                    height={38}
                    className="h-10 w-auto object-contain"
                  />
                </Link>
              </div>

              {/* Categories */}
              <nav className="flex items-center space-x-6">
                <Button
                  variant="ghost"
                  className="font-medium text-sm hover:text-primary"
                  onClick={handleCatalogClick}
                >
                  CATALOGUE
                </Button>
                {categories.slice(0, 4).map((category) => (
                  <div key={category.id} className="relative group">
                    <Button
                      variant="ghost"
                      onClick={() => handleCategoryClick(category.id)}
                      className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-accent"
                    >
                      {category.name}
                    </Button>
                  </div>
                ))}
              </nav>

              {/* Right Actions */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  className="font-medium text-sm hover:text-primary"
                  onClick={handleContactClick}
                >
                  CONTACT
                </Button>
                <a
                  href="https://wa.me/7416157474"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-[#25D366] hover:bg-[#22c55e] text-white font-semibold">
                    <Image src="/whatsapplogowhite.png" alt="WhatsApp Logo" width={20} height={20} className="mr-2" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            {/* Mobile Layout */}
            <div className="lg:hidden flex items-center justify-between h-16">
              <Link
                href="/"
                className="hover:opacity-80 transition-opacity flex items-center"
              >
                <Image
                  src="/bglogo3.png"
                  alt="RhinoDesk Logo"
                  width={150}
                  height={38}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-foreground hover:text-primary"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </header>

        <div className="bg-black text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center text-xs font-light">
            <div className="w-full flex items-center justify-between">
              <p className="hidden md:block">Discounts auto-applied in cart.</p>
              <p className="text-center w-full md:w-auto">
                Orders dispatched within 24-48 hours.
              </p>
              <p className="hidden md:block">
                Earn 2% loyalty points on every order.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 font-body">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-background border-r border-border shadow-xl overflow-y-auto animate-in slide-in-from-left-4 duration-300">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                 <Link
                    href="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:opacity-80 transition-opacity flex items-center"
                  >
                    <Image
                      src="/bglogo3.png"
                      alt="RhinoDesk Logo"
                      width={150}
                      height={38}
                      className="h-10 w-auto object-contain"
                    />
                  </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-foreground hover:text-primary"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex flex-col space-y-4 text-lg">
                <button
                  onClick={handleCatalogClick}
                  className="font-semibold py-2 text-left hover:text-primary transition-colors"
                >
                  CATALOGUE
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.id)}
                    className="font-normal text-muted-foreground py-2 text-left pl-4 hover:text-primary transition-colors"
                  >
                    {category.name}
                  </button>
                ))}
              </nav>

              <div className="mt-10 pt-6 border-t border-border space-y-4">
                 <Button
                    variant="ghost"
                    className="w-full justify-start p-0 text-lg font-semibold"
                    onClick={handleContactClick}
                  >
                    CONTACT
                  </Button>
                  <a
                  href="https://wa.me/7416157474"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button className="w-full h-12 bg-[#25D366] text-white font-bold text-base">
                    <Image src="/whatsapplogowhite.png" alt="WhatsApp Logo" width={24} height={24} className="mr-2" />
                    WhatsApp Chat
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
