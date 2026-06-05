import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Search, MapPin, TrendingUp, Award, Users, ChevronRight, Home, Building2, Landmark, DollarSign, Star, Phone, Mail, Menu, X } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  // Property data
  const featuredProperties = [
    {
      id: 1,
      title: "Modern Architectural Masterpiece",
      location: "DHA Phase 6, Islamabad",
      price: "PKR 6.85 Crore",
      beds: 6,
      baths: 8,
      sqft: "12,450",
      image: "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tag: "New Listing"
    },
    {
      id: 2,
      title: "Luxury Penthouse with City Views",
      location: "Clifton, Karachi",
      price: "PKR 5.28 Crore",
      beds: 5,
      baths: 6,
      sqft: "8,200",
      image: "https://images.unsplash.com/photo-1702411200201-3061d0eea802?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tag: "Featured"
    },
    {
      id: 3,
      title: "Mediterranean Estate",
      location: "Gulberg, Lahore",
      price: "PKR 9.15 Crore",
      beds: 8,
      baths: 10,
      sqft: "15,800",
      image: "https://images.unsplash.com/photo-1778910554261-837b19e25c26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tag: "Exclusive"
    },
    {
      id: 4,
      title: "Contemporary Hillside Villa",
      location: "Bahria Town, Islamabad",
      price: "PKR 4.53 Crore",
      beds: 5,
      baths: 7,
      sqft: "9,600",
      image: "https://images.unsplash.com/photo-1777516027356-d43488256f2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tag: "Hot"
    }
  ];

  const locations = [
    { name: "Islamabad", properties: 156, image: "https://images.unsplash.com/photo-1748199866902-3a3c818fe792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
    { name: "Karachi", properties: 203, image: "https://images.unsplash.com/photo-1640604542825-8d934dc2e5d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
    { name: "Lahore", properties: 187, image: "https://images.unsplash.com/photo-1699279477215-64c3c33a8b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
    { name: "Rawalpindi", properties: 142, image: "https://images.unsplash.com/photo-1748199866429-0eb008397adf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" }
  ];

  const agents = [
    { name: "Sarah Mitchell", title: "Senior Estate Advisor", sales: "PKR 126 Crore+", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { name: "James Chen", title: "Luxury Portfolio Director", sales: "PKR 106 Crore+", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { name: "Victoria Santos", title: "International Properties", sales: "PKR 145 Crore+", image: "https://images.unsplash.com/photo-1614786269829-d24616faf56d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" }
  ];

  const testimonials = [
    { name: "Robert Carlson", role: "CEO, Tech Ventures", text: "The level of service and expertise exceeded all expectations. They helped us find our dream estate in record time.", rating: 5 },
    { name: "Diana Wu", role: "Entrepreneur", text: "Professional, knowledgeable, and truly understanding of luxury property requirements. An exceptional experience.", rating: 5 },
    { name: "Michael Torres", role: "Investment Banker", text: "Their market insights and negotiation skills saved us millions. Simply the best in the luxury real estate market.", rating: 5 }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Premium Navigation */}
      <motion.nav
        style={{ opacity: headerOpacity }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-[#d4af37]/20"
      >
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <Landmark className="w-8 h-8 text-[#d4af37]" />
              <span className="text-xl tracking-tight">LUXE ESTATES</span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              <a href="#properties" className="hover:text-[#d4af37] transition-colors">Properties</a>
              <a href="#locations" className="hover:text-[#d4af37] transition-colors">Locations</a>
              <a href="#investment" className="hover:text-[#d4af37] transition-colors">Investment</a>
              <a href="#agents" className="hover:text-[#d4af37] transition-colors">Our Team</a>
              <a href="#insights" className="hover:text-[#d4af37] transition-colors">Insights</a>
              <Button className="bg-[#d4af37] text-[#0a0a0f] hover:bg-[#f0d675]">
                Schedule Consultation
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-[#d4af37]"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:hidden mt-4 pb-4 space-y-4"
            >
              <a href="#properties" className="block hover:text-[#d4af37] transition-colors">Properties</a>
              <a href="#locations" className="block hover:text-[#d4af37] transition-colors">Locations</a>
              <a href="#investment" className="block hover:text-[#d4af37] transition-colors">Investment</a>
              <a href="#agents" className="block hover:text-[#d4af37] transition-colors">Our Team</a>
              <a href="#insights" className="block hover:text-[#d4af37] transition-colors">Insights</a>
              <Button className="w-full bg-[#d4af37] text-[#0a0a0f] hover:bg-[#f0d675]">
                Schedule Consultation
              </Button>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section - Cinematic Luxury Experience */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with Parallax */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0f]/50 to-[#0a0a0f] z-10" />
          <img
            src="https://images.unsplash.com/photo-1762811054947-605b20298615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Luxury Estate"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-[1400px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <Badge className="mb-6 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30 px-6 py-2 text-sm">
              Ultra-Luxury Real Estate
            </Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight leading-[1.1]">
              Discover Your
              <br />
              <span className="bg-gradient-to-r from-[#d4af37] via-[#f0d675] to-[#d4af37] bg-clip-text text-transparent">
                Dream Estate
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Experience unparalleled luxury living in the world's most prestigious locations
            </p>
          </motion.div>

          {/* Integrated Property Search */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="backdrop-blur-xl bg-white/5 border border-[#d4af37]/20 rounded-2xl p-6 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input
                  placeholder="Location"
                  className="bg-white/5 border-[#d4af37]/20 text-white placeholder:text-gray-400"
                />
                <Input
                  placeholder="Property Type"
                  className="bg-white/5 border-[#d4af37]/20 text-white placeholder:text-gray-400"
                />
                <Input
                  placeholder="Price Range"
                  className="bg-white/5 border-[#d4af37]/20 text-white placeholder:text-gray-400"
                />
                <Button className="bg-[#d4af37] text-[#0a0a0f] hover:bg-[#f0d675] h-full">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-6 h-10 border-2 border-[#d4af37]/50 rounded-full flex items-start justify-center p-2"
            >
              <motion.div className="w-1 h-2 bg-[#d4af37] rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section id="properties" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
              Curated Collection
            </Badge>
            <h2 className="text-5xl md:text-6xl mb-6">Featured Properties</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Handpicked selection of the world's most extraordinary estates
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <Card className="overflow-hidden bg-[#12121a] border-[#d4af37]/20 hover:border-[#d4af37]/40 transition-all duration-500">
                  <div className="relative h-[400px] overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                    <Badge className="absolute top-4 right-4 bg-[#d4af37] text-[#0a0a0f]">
                      {property.tag}
                    </Badge>
                  </div>
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl mb-2">{property.title}</h3>
                        <p className="text-gray-400 flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {property.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl text-[#d4af37]">{property.price}</p>
                      </div>
                    </div>
                    <div className="flex gap-6 pt-4 border-t border-[#d4af37]/20">
                      <span className="text-gray-400">{property.beds} Beds</span>
                      <span className="text-gray-400">{property.baths} Baths</span>
                      <span className="text-gray-400">{property.sqft} sqft</span>
                    </div>
                    <Button className="w-full mt-6 bg-transparent border border-[#d4af37]/30 hover:bg-[#d4af37]/10 text-[#d4af37]">
                      View Details
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Property Showcase */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent to-[#12121a]/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
                Experience Luxury
              </Badge>
              <h2 className="text-5xl mb-6">Virtual Property Tours</h2>
              <p className="text-xl text-gray-400 mb-8">
                Immerse yourself in stunning 3D walkthroughs and virtual reality experiences of our exclusive properties. Tour from anywhere in the world.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Home, title: "360° Virtual Tours", desc: "Explore every corner in stunning detail" },
                  { icon: Building2, title: "3D Floor Plans", desc: "Interactive architectural layouts" },
                  { icon: Award, title: "Drone Footage", desc: "Aerial views of properties and surroundings" }
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 items-start p-4 rounded-xl bg-[#12121a]/50 border border-[#d4af37]/10"
                  >
                    <feature.icon className="w-6 h-6 text-[#d4af37] flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-lg mb-1">{feature.title}</h4>
                      <p className="text-gray-400">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1780257562963-3389a4105371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Luxury Interior"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <Button className="bg-[#d4af37] text-[#0a0a0f] hover:bg-[#f0d675]">
                    Start Virtual Tour
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Premium Locations */}
      <section id="locations" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
              Global Presence
            </Badge>
            <h2 className="text-5xl md:text-6xl mb-6">Premium Locations</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Exclusive properties in Pakistan's most prestigious locations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((location, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative h-[400px] rounded-2xl overflow-hidden">
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl mb-2">{location.name}</h3>
                    <p className="text-[#d4af37]">{location.properties} Properties</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section id="investment" className="py-32 px-6 bg-gradient-to-b from-[#12121a]/50 to-transparent">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1759256243437-9c8f7238c42b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Investment Property"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
                Smart Investment
              </Badge>
              <h2 className="text-5xl mb-6">Strategic Real Estate Investment</h2>
              <p className="text-xl text-gray-400 mb-8">
                Build generational wealth through carefully curated luxury real estate opportunities in Pakistan's growing markets with proven appreciation potential.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { value: "15.2%", label: "Avg. Annual Return" },
                  { value: "PKR 784 Crore+", label: "Properties Sold" },
                  { value: "1,200+", label: "Happy Investors" },
                  { value: "15+", label: "Cities in Pakistan" }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center p-6 rounded-xl bg-[#12121a]/50 border border-[#d4af37]/10"
                  >
                    <div className="text-3xl text-[#d4af37] mb-2">{stat.value}</div>
                    <div className="text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
              <Button className="bg-[#d4af37] text-[#0a0a0f] hover:bg-[#f0d675]">
                <DollarSign className="w-5 h-5 mr-2" />
                Investment Portfolio
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
              Our Difference
            </Badge>
            <h2 className="text-5xl md:text-6xl mb-6">Why Choose Luxe Estates</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Unmatched expertise, exclusive access, and personalized service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Expert Guidance",
                desc: "30+ years combined experience in ultra-luxury real estate markets across Pakistan"
              },
              {
                icon: Landmark,
                title: "Exclusive Access",
                desc: "Off-market listings and pre-launch opportunities not available elsewhere"
              },
              {
                icon: Users,
                title: "White-Glove Service",
                desc: "Dedicated concierge team managing every detail of your property journey"
              },
              {
                icon: TrendingUp,
                title: "Market Intelligence",
                desc: "Real-time analytics and insights powered by proprietary data systems"
              },
              {
                icon: DollarSign,
                title: "Investment Strategy",
                desc: "Expert financial modeling and portfolio optimization for maximum returns"
              },
              {
                icon: Star,
                title: "Client First",
                desc: "Confidential, discreet transactions with your privacy as our priority"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-8 bg-[#12121a] border-[#d4af37]/20 hover:border-[#d4af37]/40 transition-all duration-500 h-full">
                  <div className="w-16 h-16 rounded-xl bg-[#d4af37]/10 flex items-center justify-center mb-6 group-hover:bg-[#d4af37]/20 transition-colors">
                    <feature.icon className="w-8 h-8 text-[#d4af37]" />
                  </div>
                  <h3 className="text-2xl mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent to-[#12121a]/50">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
              Success Stories
            </Badge>
            <h2 className="text-5xl md:text-6xl mb-6">Client Testimonials</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Hear from those who found their dream properties with us
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-8 bg-[#12121a] border-[#d4af37]/20 h-full">
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-300 mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <div className="pt-6 border-t border-[#d4af37]/20">
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Agents */}
      <section id="agents" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
              Meet Our Team
            </Badge>
            <h2 className="text-5xl md:text-6xl mb-6">Expert Advisors</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Industry-leading professionals dedicated to your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {agents.map((agent, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <Card className="overflow-hidden bg-[#12121a] border-[#d4af37]/20 hover:border-[#d4af37]/40 transition-all duration-500">
                  <div className="relative h-[400px] overflow-hidden">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent opacity-60" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl mb-2">{agent.name}</h3>
                    <p className="text-[#d4af37] mb-4">{agent.title}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#d4af37]/20">
                      <span className="text-gray-400">Total Sales</span>
                      <span className="text-xl text-[#d4af37]">{agent.sales}</span>
                    </div>
                    <Button className="w-full mt-6 bg-transparent border border-[#d4af37]/30 hover:bg-[#d4af37]/10 text-[#d4af37]">
                      Contact Agent
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Insights */}
      <section id="insights" className="py-32 px-6 bg-gradient-to-b from-[#12121a]/50 to-transparent">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
                Market Intelligence
              </Badge>
              <h2 className="text-5xl mb-6">Data-Driven Insights</h2>
              <p className="text-xl text-gray-400 mb-8">
                Stay ahead with our proprietary market analysis, trend forecasts, and investment intelligence.
              </p>
              <div className="space-y-6">
                {[
                  { metric: "Market Growth", value: "+12.3%", period: "YoY" },
                  { metric: "Avg. Days on Market", value: "45", period: "Luxury Segment" },
                  { metric: "Price Appreciation", value: "+8.7%", period: "Premium Locations" }
                ].map((insight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-6 rounded-xl bg-[#12121a]/50 border border-[#d4af37]/10"
                  >
                    <div>
                      <div className="text-gray-400 mb-1">{insight.metric}</div>
                      <div className="text-sm text-gray-500">{insight.period}</div>
                    </div>
                    <div className="text-3xl text-[#d4af37]">{insight.value}</div>
                  </motion.div>
                ))}
              </div>
              <Button className="mt-8 bg-[#d4af37] text-[#0a0a0f] hover:bg-[#f0d675]">
                <TrendingUp className="w-5 h-5 mr-2" />
                Full Market Report
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#d4af37]/20 bg-[#12121a]/50 p-8">
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xl mb-4">Luxury Market Trends</h4>
                    <div className="h-48 flex items-end gap-2">
                      {[65, 72, 68, 80, 75, 88, 92, 85].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${height}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1, duration: 0.5 }}
                          className="flex-1 bg-gradient-to-t from-[#d4af37] to-[#f0d675] rounded-t"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-[#1a1a24]">
                      <div className="text-[#d4af37] text-2xl mb-1">856</div>
                      <div className="text-gray-400 text-sm">Active Listings</div>
                    </div>
                    <div className="p-4 rounded-lg bg-[#1a1a24]">
                      <div className="text-[#d4af37] text-2xl mb-1">PKR 12.6 Cr</div>
                      <div className="text-gray-400 text-sm">Avg. Price</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Consultation */}
      <section className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1776363284806-873eeef565a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
                alt="Contact"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/95 to-[#0a0a0f]/80" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 p-16">
              <div>
                <Badge className="mb-6 bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30">
                  Get in Touch
                </Badge>
                <h2 className="text-5xl mb-6">Schedule Your Private Consultation</h2>
                <p className="text-xl text-gray-300 mb-8">
                  Let our expert advisors guide you to your perfect luxury property. Complimentary, confidential, and tailored to your unique requirements.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                      <Phone className="w-6 h-6 text-[#d4af37]" />
                    </div>
                    <div>
                      <div className="text-gray-400">Call Us</div>
                      <div className="text-lg">+92 (51) 555-LUXE</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-[#d4af37]" />
                    </div>
                    <div>
                      <div className="text-gray-400">Email</div>
                      <div className="text-lg">concierge@luxeestates.pk</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="backdrop-blur-xl bg-white/5 border border-[#d4af37]/20 rounded-2xl p-8">
                <h3 className="text-2xl mb-6">Request Consultation</h3>
                <div className="space-y-4">
                  <Input
                    placeholder="Full Name"
                    className="bg-white/5 border-[#d4af37]/20 text-white placeholder:text-gray-400"
                  />
                  <Input
                    placeholder="Email Address"
                    type="email"
                    className="bg-white/5 border-[#d4af37]/20 text-white placeholder:text-gray-400"
                  />
                  <Input
                    placeholder="Phone Number"
                    type="tel"
                    className="bg-white/5 border-[#d4af37]/20 text-white placeholder:text-gray-400"
                  />
                  <Input
                    placeholder="Budget Range"
                    className="bg-white/5 border-[#d4af37]/20 text-white placeholder:text-gray-400"
                  />
                  <textarea
                    placeholder="Tell us about your ideal property..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-[#d4af37]/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                  />
                  <Button className="w-full bg-[#d4af37] text-[#0a0a0f] hover:bg-[#f0d675] h-12">
                    Schedule Consultation
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#d4af37]/20 py-16 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Landmark className="w-8 h-8 text-[#d4af37]" />
                <span className="text-xl">LUXE ESTATES</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Redefining luxury real estate in Pakistan with unparalleled expertise and exclusive access.
              </p>
            </div>
            <div>
              <h4 className="text-lg mb-4">Properties</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Featured Listings</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">New Developments</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Investment Portfolio</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Off-Market</div>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">Company</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">About Us</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Our Team</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Careers</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Press</div>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">Resources</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Market Reports</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Buyer's Guide</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Seller's Guide</div>
                <div className="hover:text-[#d4af37] cursor-pointer transition-colors">Contact</div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-[#d4af37]/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">© 2026 Luxe Estates. All rights reserved.</p>
            <div className="flex gap-6 text-gray-400">
              <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Terms of Service</span>
              <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Sitemap</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
