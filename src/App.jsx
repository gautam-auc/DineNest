import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  ShieldCheck, 
  Truck, 
  Award, 
  Search, 
  User, 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronDown, 
  Heart, 
  Mail, 
  MapPin, 
  Phone 
} from 'lucide-react';

/* ── DineNest Logo Component rendering the full logo.png ── */
const DineNestLogo = ({ height = 48 }) => {
  return (
    <img 
      src="/logo.png" 
      alt="DineNest Logo" 
      style={{ height: `${height}px` }}
      className="w-auto object-contain" 
    />
  );
};

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wishlist, setWishlist] = useState({});
  const [openDropdown, setOpenDropdown] = useState(null); // 'shop' | 'categories' | null
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('[data-dropdown-root]')) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-close dropdown after 6 seconds
  useEffect(() => {
    if (openDropdown) {
      const timer = setTimeout(() => {
        setOpenDropdown(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [openDropdown]);


  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const categories = [
    { 
      name: 'Bed Linen', 
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&h=500&q=80',
      link: '#'
    },
    { 
      name: 'Table Linen', 
      image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=400&h=500&q=80',
      link: '#'
    },
    { 
      name: 'Bath Linen', 
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&h=500&q=80',
      link: '#'
    },
    { 
      name: 'Curtains', 
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&h=500&q=80',
      link: '#'
    },
    { 
      name: 'Cushions & Covers', 
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=400&h=500&q=80',
      link: '#'
    },
    { 
      name: 'Throws & Blankets', 
      image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=400&h=500&q=80',
      link: '#'
    }
  ];

  const products = [
    {
      id: 1,
      name: '100% Cotton Bedsheet Set',
      priceRange: '₹1,299 – ₹1,699',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&h=533&q=80'
    },
    {
      id: 2,
      name: 'Premium Table Cover',
      priceRange: '₹699 – ₹999',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&h=533&q=80'
    },
    {
      id: 3,
      name: 'Luxury Bath Towel Set',
      priceRange: '₹799 – ₹1,199',
      image: 'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=400&h=533&q=80'
    },
    {
      id: 4,
      name: 'Designer Cushion Cover',
      priceRange: '₹299 – ₹489',
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=400&h=533&q=80'
    },
    {
      id: 5,
      name: 'Soft Knit Throw Blanket',
      priceRange: '₹1,099 – ₹1,689',
      image: 'https://images.unsplash.com/photo-1511389026070-a14ae610a1be?auto=format&fit=crop&w=400&h=533&q=80'
    }
  ];

  return (
    <div className="bg-stone-50 text-stone-900 min-h-screen flex flex-col">
      
      {/* 1. Top Bar */}
      <div className="bg-[#F5F2EB] text-[10px] md:text-[11px] py-2.5 px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-2 uppercase tracking-widest text-[#7C725E] font-medium border-b border-[#EBE6DC]">
        <span>Welcome to DineNest by AVS EXPORT</span>
        <div className="flex items-center gap-2">
          <Phone className="w-3 h-3" />
          <span>Selva kumar: 98432-85548 | Ananth Kumar: 9997985103</span>
        </div>
      </div>

      {/* 2. Navigation */}
      <nav className={`sticky top-0 z-50 flex items-center justify-between px-6 md:px-16 bg-white border-b border-gray-100 nav-base ${scrolled ? 'nav-scrolled' : ''}`}>
        {/* Logo */}
        <a href="#" className="flex items-center py-2">
          <DineNestLogo height={52} />
        </a>
        
        {/* Navigation Links */}
        <div className="hidden md:flex space-x-10 text-sm font-medium tracking-wide text-gray-700">
          <a href="#" className="hover:text-accent transition-colors duration-200">Home</a>

          {/* Shop Dropdown */}
          <div className="relative" data-dropdown-root>
            <button
              onClick={() => setOpenDropdown(openDropdown === 'shop' ? null : 'shop')}
              className={`hover:text-accent transition-colors duration-200 flex items-center gap-1 font-medium ${openDropdown === 'shop' ? 'text-accent' : ''}`}
            >
              Shop
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === 'shop' ? 'rotate-180' : ''}`} />
            </button>
            {openDropdown === 'shop' && (
              <div className="absolute left-0 top-full mt-3 w-52 bg-white border border-gray-100 shadow-xl rounded-lg py-2 z-50 animate-fade-in">
                <a href="#shop" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>All Products
                </a>
                <a href="#shop" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>New Arrivals
                </a>
                <a href="#shop" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>Best Sellers
                </a>
              </div>
            )}
          </div>

          {/* Categories Dropdown */}
          <div className="relative" data-dropdown-root>
            <button
              onClick={() => setOpenDropdown(openDropdown === 'categories' ? null : 'categories')}
              className={`hover:text-accent transition-colors duration-200 flex items-center gap-1 font-medium ${openDropdown === 'categories' ? 'text-accent' : ''}`}
            >
              Categories
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === 'categories' ? 'rotate-180' : ''}`} />
            </button>
            {openDropdown === 'categories' && (
              <div className="absolute left-0 top-full mt-3 w-52 bg-white border border-gray-100 shadow-xl rounded-lg py-2 z-50 animate-fade-in">
                <a href="#" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>Bed Linen
                </a>
                <a href="#" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>Table Linen
                </a>
                <a href="#" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>Bath Linen
                </a>
                <a href="#" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>Curtains
                </a>
                <a href="#" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>Cushions &amp; Covers
                </a>
                <a href="#" onClick={() => setOpenDropdown(null)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-[#F5F2EB] hover:text-accent transition-colors">
                  <span className="w-1 h-1 rounded-full bg-accent inline-block"></span>Throws &amp; Blankets
                </a>
              </div>
            )}
          </div>

          <a href="#about" className="hover:text-accent transition-colors duration-200">About Us</a>
          <a href="#contact" className="hover:text-accent transition-colors duration-200">Contact Us</a>
        </div>
        
        {/* Utility Icons */}
        <div className="flex items-center space-x-6 text-gray-700">
          <button onClick={() => setSearchOpen(true)} className="hover:text-accent transition-colors duration-200" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:text-accent transition-colors duration-200" aria-label="Account">
            <User className="w-5 h-5" />
          </button>
          <button className="relative hover:text-accent transition-colors duration-200" aria-label="Cart" onClick={handleAddToCart}>
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          {/* Mobile Menu Toggle */}
          <button className="md:hidden hover:text-accent transition-colors duration-200" onClick={() => setMobileMenuOpen(true)} aria-label="Menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      <div className={`fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className={`bg-white w-3/4 max-w-sm h-full p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-stone-100">
              <DineNestLogo height={40} />
              <button onClick={() => setMobileMenuOpen(false)} className="text-gray-500 hover:text-black"><X className="w-6 h-6" /></button>
            </div>
            <div className="flex flex-col space-y-4 py-8 text-base font-medium text-gray-800">
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent py-2 border-b border-stone-50">Home</a>
              <a href="#shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent py-2 border-b border-stone-50">Shop</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent py-2 border-b border-stone-50">Categories</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent py-2 border-b border-stone-50">About Us</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent py-2 border-b border-stone-50">Contact Us</a>
            </div>
          </div>
          <div className="pt-6 border-t border-stone-100 text-xs text-stone-500 uppercase tracking-wider">
            <p className="mb-2">Selva kumar: 98432-85548</p>
            <p>Ananth Kumar: 9997985103</p>
          </div>
        </div>
      </div>

      {/* 3. Hero Section */}
      <header className="relative h-[650px] flex items-center justify-center text-white overflow-hidden">
        <img src="/hero_bg.jpg" alt="Hero Background" className="absolute inset-0 w-full h-full object-cover brightness-[0.55] scale-105 transition-transform duration-[10s] ease-out hover:scale-100" />
        <div className="relative z-10 text-center max-w-3xl px-6 md:px-12 flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight drop-shadow-sm">
            Premium Home Textiles for Every Home
          </h1>
          <p className="mb-10 text-base md:text-xl font-light text-stone-200 max-w-2xl leading-relaxed">
            Manufacturer &amp; Exporter of High Quality Home Textiles to Overseas Countries &amp; India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="#shop" className="bg-[#C5A059] hover:bg-[#b08c48] text-white px-10 py-4 text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-center">
              SHOP NOW
            </a>
            <a href="#contact" className="border border-white hover:bg-white hover:text-gray-900 text-white px-10 py-4 text-xs font-bold tracking-widest uppercase transition-all duration-300 text-center">
              CONTACT US
            </a>
          </div>
        </div>
      </header>

      {/* 4. Features Section */}
      <section className="py-16 bg-[#F5F2EB] border-b border-[#EBE6DC]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          <div className="flex flex-col items-center text-center group">
            <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
              <Globe className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold text-sm text-gray-900 tracking-wide mb-1 uppercase">Global Export</h3>
            <p className="text-xs text-gray-500 max-w-[200px]">We export to USA &amp; overseas countries</p>
          </div>
          <div className="flex flex-col items-center text-center group">
            <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
              <ShieldCheck className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold text-sm text-gray-900 tracking-wide mb-1 uppercase">Premium Quality</h3>
            <p className="text-xs text-gray-500 max-w-[200px]">Finest materials &amp; quality craftsmanship</p>
          </div>
          <div className="flex flex-col items-center text-center group">
            <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
              <Truck className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold text-sm text-gray-900 tracking-wide mb-1 uppercase">Reliable Shipping</h3>
            <p className="text-xs text-gray-500 max-w-[200px]">Timely delivery across the globe</p>
          </div>
          <div className="flex flex-col items-center text-center group">
            <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
              <Award className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold text-sm text-gray-900 tracking-wide mb-1 uppercase">Trusted by Leaders</h3>
            <p className="text-xs text-gray-500 max-w-[200px]">Serving Flipkart, Meesho &amp; more</p>
          </div>
        </div>
      </section>

      {/* 5. Shop by Category */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <span className="text-xs text-accent uppercase tracking-[0.25em] font-bold block mb-3">Explore Our Collection</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 relative inline-block pb-4">
            Shop by Category
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-accent"></span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {categories.map((cat, idx) => (
            <a key={idx} href={cat.link} className="group text-center flex flex-col items-center">
              <div className="w-full aspect-[4/5] bg-stone-100 mb-5 overflow-hidden shadow-sm rounded-sm">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <p className="font-bold text-base text-gray-900 mb-1">{cat.name}</p>
              <span className="text-xs text-accent underline underline-offset-4 group-hover:text-black transition-colors duration-300">View Collection →</span>
            </a>
          ))}
        </div>
      </section>

      {/* 6. Best Sellers */}
      <section id="shop" className="py-24 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
          <div className="text-center mb-16">
            <span className="text-xs text-accent uppercase tracking-[0.25em] font-bold block mb-3">Featured Products</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 relative inline-block pb-4">
              Best Sellers
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-accent"></span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {products.map((prod) => (
              <div key={prod.id} className="flex flex-col bg-white border border-gray-100 rounded-sm overflow-hidden group shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="relative w-full aspect-[3/4] bg-stone-50 overflow-hidden">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <button 
                    onClick={() => toggleWishlist(prod.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-500 hover:text-red-500 transition-colors"
                    aria-label="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 transition-colors ${wishlist[prod.id] ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-semibold text-sm text-gray-950 mb-2 tracking-wide leading-snug">{prod.name}</h3>
                  <p className="text-sm font-semibold text-accent mb-4">{prod.priceRange}</p>
                  <button 
                    onClick={handleAddToCart}
                    className="mt-auto w-full border border-accent text-accent hover:bg-accent hover:text-white py-2.5 text-[11px] font-bold tracking-widest uppercase transition-all duration-300"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. About AVS EXPORT */}
      <section id="about" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 w-full h-[450px] overflow-hidden shadow-md rounded-sm">
            <img src="/factory_about.jpg" alt="AVS EXPORT Textile Manufacturing" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center">
            <span className="text-xs text-accent uppercase tracking-[0.25em] font-bold block mb-3">Who We Are</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">About AVS EXPORT</h2>
            <div className="w-16 h-0.5 bg-accent mb-8"></div>
            <p className="text-gray-600 mb-6 text-base leading-relaxed">
              AVS EXPORT under the brand DineNest is a leading manufacturer and exporter of premium home textiles. We supply a wide range of quality products to international markets and top platforms in India such as Flipkart and Meesho.
            </p>
            <p className="text-gray-600 mb-10 text-base leading-relaxed">
              Our commitment to quality, timely delivery, and customer satisfaction makes us a trusted partner worldwide. We craft products that blend comfort, durability, and contemporary style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-accent hover:bg-[#b08c48] text-white px-8 py-3.5 text-xs font-bold tracking-widest uppercase transition-all duration-300">KNOW MORE</button>
              <button className="border border-gray-300 text-gray-700 hover:border-black hover:text-black px-8 py-3.5 text-xs font-bold tracking-widest uppercase transition-all duration-300">CONTACT US</button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Stats Section */}
      <section className="py-20 stats-dark text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:rotate-12">
              <Globe className="w-6 h-6 text-accent" />
            </div>
            <p className="text-3xl md:text-4xl font-bold mb-2">10+</p>
            <p className="text-xs uppercase tracking-widest text-stone-300">Countries Exported</p>
          </div>
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:rotate-12">
              <ShoppingBag className="w-6 h-6 text-accent" />
            </div>
            <p className="text-3xl md:text-4xl font-bold mb-2">500+</p>
            <p className="text-xs uppercase tracking-widest text-stone-300">Products</p>
          </div>
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:rotate-12">
              <Heart className="w-6 h-6 text-accent" />
            </div>
            <p className="text-3xl md:text-4xl font-bold mb-2">100+</p>
            <p className="text-xs uppercase tracking-widest text-stone-300">Happy Clients</p>
          </div>
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:rotate-12">
              <Award className="w-6 h-6 text-accent" />
            </div>
            <p className="text-3xl md:text-4xl font-bold mb-2">5+</p>
            <p className="text-xs uppercase tracking-widest text-stone-300">Years of Excellence</p>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="py-24 bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
          <div className="text-center mb-16">
            <span className="text-xs text-accent uppercase tracking-[0.25em] font-bold block mb-3">What Our Clients Say</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 relative inline-block pb-4">
              Trusted by Thousands
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-accent"></span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 (Flipkart) */}
            <div className="bg-[#FDFDFD] p-8 border border-gray-100 shadow-sm rounded-sm flex flex-col justify-between items-center text-center">
              <div className="h-10 flex items-center mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-8 h-8 text-[#2874F0]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.4z"/>
                  </svg>
                  <span className="font-black text-xl text-[#2874F0] italic tracking-tight">flipkart</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm italic mb-6 leading-relaxed">
                "DineNest products are of excellent quality and our customers love them."
              </p>
              <span className="font-bold text-xs text-gray-800 uppercase tracking-widest">— Flipkart Team</span>
            </div>

            {/* Testimonial 2 (Meesho) */}
            <div className="bg-[#FDFDFD] p-8 border border-gray-100 shadow-sm rounded-sm flex flex-col justify-between items-center text-center">
              <div className="h-10 flex items-center mb-6">
                <span className="font-extrabold text-2xl text-[#E71C6F] tracking-tight">meesho</span>
              </div>
              <p className="text-gray-600 text-sm italic mb-6 leading-relaxed">
                "Reliable supplier with on-time delivery and great product range."
              </p>
              <span className="font-bold text-xs text-gray-800 uppercase tracking-widest">— Meesho Team</span>
            </div>

            {/* Testimonial 3 (USA Client) */}
            <div className="bg-[#FDFDFD] p-8 border border-gray-100 shadow-sm rounded-sm flex flex-col justify-between items-center text-center">
              <div className="h-10 flex items-center mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-8 h-5" viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="40" fill="#B22234"/>
                    <rect y="3" width="60" height="3.08" fill="white"/>
                    <rect y="9.23" width="60" height="3.08" fill="white"/>
                    <rect y="15.38" width="60" height="3.08" fill="white"/>
                    <rect y="21.54" width="60" height="3.08" fill="white"/>
                    <rect y="27.69" width="60" height="3.08" fill="white"/>
                    <rect y="33.85" width="60" height="3.08" fill="white"/>
                    <rect width="24" height="21.54" fill="#3C3B6E"/>
                  </svg>
                  <span className="font-semibold text-sm text-gray-700">USA Client</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm italic mb-6 leading-relaxed">
                "Great craftsmanship and premium textiles. Highly recommended."
              </p>
              <span className="font-bold text-xs text-gray-800 uppercase tracking-widest">— USA Client</span>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-[#F5F2EB] text-gray-800 pt-20 border-t border-[#EBE6DC]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          {/* Col 1: About & Social */}
          <div className="flex flex-col gap-6">
            <DineNestLogo height={36} />
            <p className="text-xs text-gray-500 leading-relaxed max-w-[280px]">
              DineNest by AVS EXPORT - Premium Home Textiles Manufacturer &amp; Exporter. Bringing comfort and style to your home.
            </p>
            <div className="flex gap-4 text-gray-500">
              <a href="#" className="hover:text-accent transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-gray-950 mb-6 relative inline-block pb-2">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-[1px] bg-accent"></span>
            </h4>
            <ul className="flex flex-col gap-3 text-xs text-gray-500">
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Categories</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Col 3: Customer Service */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-gray-950 mb-6 relative inline-block pb-2">
              Customer Service
              <span className="absolute bottom-0 left-0 w-8 h-[1px] bg-accent"></span>
            </h4>
            <ul className="flex flex-col gap-3 text-xs text-gray-500">
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">My Account</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Returns &amp; Refunds</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Terms &amp; Conditions</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent hover:underline underline-offset-4 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div id="contact">
            <h4 className="font-bold text-sm uppercase tracking-widest text-gray-950 mb-6 relative inline-block pb-2">
              Contact Us
              <span className="absolute bottom-0 left-0 w-8 h-[1px] bg-accent"></span>
            </h4>
            <ul className="flex flex-col gap-4 text-xs text-gray-500">
              <li className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>
                  Selva kumar: 98432-85548<br />
                  Ananth Kumar: 9997985103
                </span>
              </li>
              <li className="flex gap-3 items-start">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:info@dinenest.com" className="hover:text-accent hover:underline">info@dinenest.com</a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>AVS EXPORT, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Payments */}
        <div className="bg-[#1A251E] text-stone-400 py-6 px-6 md:px-16 text-xs border-t border-stone-800">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 flex-wrap">
            <p>© 2025 DineNest by AVS EXPORT. All Rights Reserved.</p>
            {/* Payment icons with brand logos + labels */}
            <div className="flex gap-2.5 items-center flex-wrap justify-center">

              {/* Visa */}
              <div className="flex items-center gap-1.5 bg-[#1A1F71] px-2.5 py-1.5 rounded">
                <svg width="22" height="14" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M293 350L325 150H379L347 350H293Z" fill="white"/>
                  <path d="M524 155C513 151 496 147 476 147C423 147 385 174 385 213C385 242 413 258 434 268C455 278 463 285 463 295C463 309 447 316 430 316C407 316 394 313 375 305L367 301L358 351C372 357 398 363 425 363C481 363 519 337 519 296C519 274 505 257 476 242C457 233 446 224 446 214C446 204 458 194 483 194C503 194 518 198 530 203L536 206L524 155Z" fill="white"/>
                  <path d="M637 150H595C582 150 572 154 567 168L491 350H547L558 319H626L633 350H683L637 150ZM573 278C577 268 597 213 597 213C597 213 602 200 605 191L609 211C609 211 622 271 625 278H573Z" fill="white"/>
                  <path d="M246 150L194 285L188 257C178 227 152 194 122 178L169 350H226L305 150H246Z" fill="white"/>
                  <path d="M152 150H63L62 155C129 172 174 208 193 258L174 169C171 155 162 150 152 150Z" fill="#F9A533"/>
                </svg>
                <span className="text-white text-[9px] font-bold tracking-widest">VISA</span>
              </div>

              {/* Mastercard */}
              <div className="flex items-center gap-1.5 bg-[#252525] px-2.5 py-1.5 rounded">
                <svg width="22" height="14" viewBox="0 0 38 24" fill="none">
                  <circle cx="14" cy="12" r="9" fill="#EB001B"/>
                  <circle cx="24" cy="12" r="9" fill="#F79E1B"/>
                  <path d="M19 5.27A9 9 0 0 1 19 18.73A9 9 0 0 1 19 5.27Z" fill="#FF5F00"/>
                </svg>
                <span className="text-white text-[9px] font-bold tracking-widest">MC</span>
              </div>

              {/* PayPal */}
              <div className="flex items-center gap-1.5 bg-[#003087] px-2.5 py-1.5 rounded">
                <svg width="14" height="16" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.9 4.6C19.6 3.1 17.3 2.4 14.2 2.4H5.3C4.7 2.4 4.1 2.9 4 3.5L0.4 25.2C0.3 25.7 0.7 26.1 1.2 26.1H6.5L7.9 17.3L7.8 17.8C8 17.1 8.5 16.6 9.2 16.6H11.7C17 16.6 21.1 14.4 22.3 8.2C22.3 8 22.4 7.8 22.4 7.6C22.1 5.8 21.7 5.1 20.9 4.6Z" fill="#009CDE"/>
                  <path d="M9.6 8.6C9.8 7.9 10.4 7.4 11.1 7.4H17.8C18.6 7.4 19.3 7.5 19.9 7.7C20.5 7.9 21 8.1 21.4 8.5C21.7 8.8 21.9 9.2 22 9.6C22 9.7 22 9.8 22 9.9C22.1 9.9 22.1 9.9 22.1 10C22.1 10 22.1 10 22.1 10.1C20.9 16.2 16.8 18.5 11.5 18.5H9.1C8.4 18.5 7.8 19 7.7 19.7L6 29.3C5.9 29.7 6.2 30 6.6 30H11.2C11.8 30 12.3 29.6 12.4 29L12.5 28.7L13.4 23.3L13.5 22.9C13.6 22.3 14.1 21.9 14.7 21.9H15.4C20 21.9 23.6 19.9 24.6 14.5C25.1 12.2 24.8 10.4 23.8 9.1C23.4 8.7 23 8.4 22.5 8.1C22.5 8.2 22.4 8.2 22.4 8.3C22.3 8.6 22.2 9 22.1 9.3" fill="#012169"/>
                </svg>
                <span className="text-white text-[9px] font-bold tracking-widest">PAYPAL</span>
              </div>

              {/* Apple Pay */}
              <div className="flex items-center gap-1.5 bg-black px-2.5 py-1.5 rounded">
                <svg width="12" height="14" viewBox="0 0 814 1000" fill="white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105.4-61-155.5-127c-73.8-100.4-133.4-261.4-133.4-413.8 0-222.1 144.4-339.4 286.9-339.4 75.6 0 138.6 49.9 184.8 49.9 44.3 0 114.1-52.6 198.3-52.6 32.2 0 136.1 3.2 204.4 124.5zM522.9 43.4C554.3 5.5 576.5 0 576.5 0c3.2 0 6.4 1.3 6.4 5.1 0 40.2-63.7 104.9-104.2 113.2-27.5 5.8-76 21.6-76 0 0-37 74.7-94.4 120.2-74.9z"/>
                </svg>
                <span className="text-white text-[9px] font-bold tracking-widest">APPLE PAY</span>
              </div>

              {/* Google Pay */}
              <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded border border-stone-600">
                <svg width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="text-[#3c4043] text-[9px] font-bold tracking-widest">G PAY</span>
              </div>

            </div>
          </div>
        </div>
      </footer>

      {/* Search Overlay */}
      <div className={`fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-md flex items-start justify-center pt-24 px-6 transition-opacity duration-300 ${searchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className={`bg-white w-full max-w-2xl rounded-lg shadow-2xl p-6 md:p-8 transition-all duration-300 transform ${searchOpen ? 'translate-y-0 scale-100' : '-translate-y-12 scale-95'}`}>
          <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">Search Products</span>
            <button onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-black transition-colors" aria-label="Close search">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="relative flex items-center mb-6">
            <Search className="absolute left-4 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-stone-200 rounded-md focus:outline-none focus:border-accent text-sm text-stone-900 transition-colors"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Popular Searches</p>
            <div className="flex flex-wrap gap-2">
              {['Bedsheet', 'Table Cover', 'Bath Towel', 'Cushion Cover', 'Throw Blanket'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => setSearchQuery(item)}
                  className="bg-stone-50 hover:bg-[#F5F2EB] hover:text-accent border border-stone-200 hover:border-accent text-stone-600 text-xs px-3.5 py-2 rounded-full transition-all duration-200"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default App;
