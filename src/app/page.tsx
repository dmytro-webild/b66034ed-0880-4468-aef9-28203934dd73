"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="medium"
        background="grid"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Website Types",
          id: "#website-types",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Portfolio",
          id: "#portfolio",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/letter-v-big-logo-pack-design-creative-modern-logos-design-your-business-vector-brand-name-illustration_1142-19124.jpg"
      logoAlt="Vanguard Web Agency Logo"
      brandName="Vanguard Web Agency"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitDoubleCarousel
      background={{
        variant: "glowing-orb",
      }}
      title="Professional Websites That Turn Visitors Into Clients"
      description="We design modern, responsive, and animated websites that help businesses grow and stand out online."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-books-versus-technology_23-2150063006.jpg",
          imageAlt: "Sleek modern web interface mockup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-remote-worker-uses-chroma-key-screen-gadget_482257-121486.jpg",
          imageAlt: "High-fidelity SaaS landing page mockup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/light-leak-overlay-effect-with-blur-blue-light-leak-noisy-retro-film_474888-8016.jpg",
          imageAlt: "Animated website concept with smooth transitions",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-black-friday-composition-black-background_23-2148666983.jpg",
          imageAlt: "Sophisticated e-commerce product page mockup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/desktop-pc-wooden-desk-showcases-infographics-client-reach-data_482257-126353.jpg",
          imageAlt: "Dashboard interface for an analytics platform",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pc-desk-empty-photovoltaics-factory-monitoring-system-performance-closeup_482257-118100.jpg",
          imageAlt: "Dynamic portfolio website concept",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/enjoyment-activities-festivities-movies-pastime_53876-21360.jpg",
          imageAlt: "Modern website mockup for a technology startup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/futuristic-textbox-callout-titles-scifi-tech-borders-hud-frames_88138-1008.jpg",
          imageAlt: "Abstract, glowing user interface element",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-pattern-coloured-oil-bubbles-water_23-2148290151.jpg",
          imageAlt: "Full-screen website background with animated grid",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-tech-gadget_23-2151954732.jpg",
          imageAlt: "Tablet displaying responsive website design",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/laptop-screen-with-line-job-search_169016-38606.jpg",
          imageAlt: "Conceptual image of conversion optimization",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/software-application-programming-developer-technology-concept_53876-120917.jpg",
          imageAlt: "Stylized representation of cloud-based web development",
        },
      ]}
      buttons={[
        {
          text: "Get a Free Quote",
          href: "#contact",
        },
        {
          text: "Contact on WhatsApp",
          href: "https://wa.me/33780114553",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-businesswoman-with-speech-bubble_53876-25142.jpg",
          alt: "Happy businesswoman with speech bubble",
        },
        {
          src: "http://img.b2bpic.net/free-photo/male-female-graphic-designers-interacting-with-each-other_1170-2963.jpg",
          alt: "Male and female graphic designers interacting with each other",
        },
        {
          src: "http://img.b2bpic.net/free-photo/discussion-brainstorm-business-meeting-briefing_53876-15286.jpg",
          alt: "Discussion Brainstorm Business Meeting Briefing",
        },
        {
          src: "http://img.b2bpic.net/free-photo/customer-experience-creative-collage_23-2149346504.jpg",
          alt: "Customer experience creative collage",
        },
        {
          src: "http://img.b2bpic.net/free-photo/waist-up-confident-businessman-office_329181-19349.jpg",
          alt: "Waist up of confident businessman in the office",
        },
      ]}
      avatarText="Trusted by 100+ Leading Businesses"
      marqueeItems={[
        {
          type: "text",
          text: "Design Excellence",
        },
        {
          type: "text",
          text: "Seamless UI/UX",
        },
        {
          type: "text",
          text: "Conversion Focused",
        },
        {
          type: "text",
          text: "Cutting-Edge Animations",
        },
        {
          type: "text",
          text: "Premium Performance",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="About Us"
      title="About Vanguard Web Agency"
      description="Vanguard Web Agency creates modern digital experiences for businesses, entrepreneurs, and brands. We combine high-end design, smooth animations, and conversion-focused strategies to build websites that look professional and generate results."
      subdescription="Our mission is to help our clients stand out online with visually stunning, fast-loading, and fully responsive websites that truly reflect their premium brand identity. We craft every pixel with precision to ensure your digital presence is not just impressive, but also drives measurable growth and turns visitors into loyal clients."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-swirl-background_1017-2756.jpg"
      imageAlt="Abstract digital innovation and collaboration"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyNine
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      features={[
        {
          title: "Professional Business Websites",
          description: "Crafting elegant, functional websites tailored to your business needs, ensuring a strong online foundation.",
          imageSrc: "http://img.b2bpic.net/free-photo/ai-site-helping-with-software-production_1268-21626.jpg",
          imageAlt: "Professional business website",
          titleImageSrc: "http://img.b2bpic.net/free-photo/development-growth-progress-icon-concept_53876-13732.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Animated Premium Websites",
          description: "Delivering immersive experiences with smooth animations and interactive elements for a truly dynamic site.",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-with-bright-neon-colors_23-2151204927.jpg",
          imageAlt: "Animated premium website",
          titleImageSrc: "http://img.b2bpic.net/free-vector/infography-about-technological-elements_1114-189.jpg",
          buttonText: "Discover More",
        },
        {
          title: "High-Converting Landing Pages",
          description: "Designing focused landing pages optimized to capture leads and drive conversions for your campaigns.",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-with-bright-neon-colors_23-2151204916.jpg",
          imageAlt: "High-converting landing page",
          titleImageSrc: "http://img.b2bpic.net/free-vector/influencer-marketing-infographic-design_23-2147689977.jpg",
          buttonText: "Explore Pages",
        },
        {
          title: "Seamless E-commerce Websites",
          description: "Building robust online stores with intuitive navigation and secure payment gateways to boost your sales.",
          imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-credit-card-payment-online-shopping-bag-ecommerce-concept-blue-background-3d-illustration_56104-1788.jpg",
          imageAlt: "E-commerce website",
          titleImageSrc: "http://img.b2bpic.net/free-photo/online-handbag-shopping_23-2151952981.jpg",
          buttonText: "View Solutions",
        },
        {
          title: "Website Redesign & Revamp",
          description: "Transforming outdated websites into modern, engaging, and high-performance digital experiences.",
          imageSrc: "http://img.b2bpic.net/free-vector/20-user-experience-solid-glyph-icon-presentation-vector-icons-illustration_1142-16640.jpg",
          imageAlt: "Website redesign service",
          titleImageSrc: "http://img.b2bpic.net/free-photo/abstract-light-painting-dark_23-2149627912.jpg",
          buttonText: "Start Redesign",
        },
        {
          title: "Mobile Responsive Design",
          description: "Ensuring your website looks flawless and performs optimally on all devices, from desktops to smartphones.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-dj-holding-vinyl-disc-record-bar_107420-96323.jpg",
          imageAlt: "Mobile responsive design",
          titleImageSrc: "http://img.b2bpic.net/free-photo/battery-low-sign-left-side-white-background_187299-40255.jpg",
          buttonText: "See Responsiveness",
        },
        {
          title: "SEO Optimization Strategies",
          description: "Implementing advanced SEO techniques to improve your search engine rankings and increase organic traffic.",
          imageSrc: "http://img.b2bpic.net/free-vector/creative-seo-marketing-25-outline-icon-pack-such-as-marketing-data-web-seo-document_1142-21261.jpg",
          imageAlt: "SEO optimization",
          titleImageSrc: "http://img.b2bpic.net/free-photo/flat-lay-plants-tubes-book_23-2148785045.jpg",
          buttonText: "Boost SEO",
        },
        {
          title: "Social Media Integration",
          description: "Connecting your website with social platforms to enhance engagement, reach, and brand presence.",
          imageSrc: "http://img.b2bpic.net/free-psd/3d-instagram-add-icon_23-2151987507.jpg",
          imageAlt: "Social media integration",
          titleImageSrc: "http://img.b2bpic.net/free-photo/thoughtful-businessman-experienced-entrepreneur-using-smartphone-laptop-analize-information-xd_1421-648.jpg",
          buttonText: "Connect Brands",
        },
      ]}
      title="Our Premium Digital Services"
      description="We offer a comprehensive suite of web design and development services to elevate your online presence and achieve your business goals."
      tag="Services"
    />
  </div>

  <div id="website-types" data-section="website-types">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "website-type-roofing",
          name: "Roofing Companies",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/be-change-inspired-active-thunder-website_53876-124708.jpg",
          imageAlt: "Website for Roofing Companies",
        },
        {
          id: "website-type-plumbing",
          name: "Plumbing Companies",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/tools-woodworks-with-copy-space_53876-31646.jpg",
          imageAlt: "Website for Plumbing Companies",
        },
        {
          id: "website-type-hotels",
          name: "Hotels & Resorts",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-rich-woman-sitting-home_23-2149722568.jpg",
          imageAlt: "Website for Hotels",
        },
        {
          id: "website-type-restaurants",
          name: "Restaurants & Cafes",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/steak-served-with-potatoes-grilled-vegetables-sauce-wine_140725-8057.jpg",
          imageAlt: "Website for Restaurants",
        },
        {
          id: "website-type-agriculture",
          name: "Agriculture Businesses",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/inspection-vegetable-garden-quality-by-farmers_1150-7402.jpg",
          imageAlt: "Website for Agriculture Businesses",
        },
        {
          id: "website-type-real-estate",
          name: "Real Estate Agencies",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/real-estate-accommodation-property-investment-graphic-word_53876-124687.jpg",
          imageAlt: "Website for Real Estate",
        },
        {
          id: "website-type-construction",
          name: "Construction Companies",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/skyscrapers-from-low-angle-view_1359-574.jpg",
          imageAlt: "Website for Construction Companies",
        },
      ]}
      title="Website Solutions for Diverse Industries"
      description="We cater to a wide range of businesses, crafting bespoke websites that meet the unique demands and aesthetics of each industry."
      tag="Industries"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "starter",
          badge: "Value",
          badgeIcon: Sparkles,
          price: "250€",
          name: "Starter Website",
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
          features: [
            "Professional Design",
            "Mobile Responsive Layout",
            "Integrated Contact Form",
            "WhatsApp Integration",
          ],
        },
        {
          id: "business",
          badge: "Popular",
          badgeIcon: Star,
          price: "600€",
          name: "Business Website",
          buttons: [
            {
              text: "Choose Plan",
              href: "#contact",
            },
          ],
          features: [
            "Premium Design & UI/UX",
            "Smooth Animations & Transitions",
            "Essential SEO Optimization",
            "Fast Performance Optimization",
            "Advanced Custom Sections",
          ],
        },
        {
          id: "premium",
          badge: "Elite",
          badgeIcon: Award,
          price: "1200€",
          name: "Premium Agency Website",
          buttons: [
            {
              text: "Contact for Elite",
              href: "#contact",
            },
          ],
          features: [
            "Luxury Animated Design",
            "Cutting-Edge Advanced UI/UX",
            "Custom Visual Effects & Glows",
            "High Conversion Layout Mastery",
            "Exclusive Premium Branding",
          ],
        },
      ]}
      title="Transparent Pricing Plans"
      description="Choose the perfect plan for your business. All packages include premium design and dedicated support to ensure your success."
      tag="Pricing"
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <FeatureCardTwentyNine
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={true}
      features={[
        {
          title: "Luxury Fashion E-commerce",
          description: "An exquisite online store experience with custom animations and interactive product displays for a high-end fashion brand.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-friday-message-mobile-phone-screen-with-gift-box-black-background-black-friday-concept_9083-8018.jpg",
          imageAlt: "Luxury Fashion E-commerce website mockup",
          titleImageSrc: "http://img.b2bpic.net/free-photo/black-friday-sales-paper-sheets-shopping-cart_23-2147930876.jpg",
          buttonText: "View Project",
        },
        {
          title: "B2B SaaS Landing Page",
          description: "A conversion-optimized landing page for a B2B software, featuring dynamic data visualizations and clear call-to-actions.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-graphics-presentation-illustration_23-2151876381.jpg",
          imageAlt: "B2B SaaS Landing Page mockup",
          titleImageSrc: "http://img.b2bpic.net/free-vector/modern-web-banners-with-flat-design_23-2147937088.jpg",
          buttonText: "View Project",
        },
        {
          title: "Architectural Firm Portfolio",
          description: "A visually stunning portfolio website for an architectural studio, showcasing immersive project galleries and 3D renders.",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-tablet-stationery-blueprint_23-2147785555.jpg",
          imageAlt: "Architectural Firm Portfolio website mockup",
          titleImageSrc: "http://img.b2bpic.net/free-photo/home-sign-icon-left-side-white-background_187299-40319.jpg",
          buttonText: "View Project",
        },
        {
          title: "Fintech App Digital Presence",
          description: "A sleek and secure website for a financial technology application, with animated metrics and a user-friendly interface.",
          imageSrc: "http://img.b2bpic.net/free-photo/stockholder-working-from-apartment-using-mockup-mobile-phone_482257-121882.jpg",
          imageAlt: "Fintech App Digital Presence website mockup",
          titleImageSrc: "http://img.b2bpic.net/free-photo/abstract-bokeh-background-with-star-shaped-lights_23-2147815135.jpg",
          buttonText: "View Project",
        },
        {
          title: "Luxury Automotive Dealership",
          description: "An interactive digital showroom for a premium car brand, featuring 360-degree views and dynamic vehicle configurators.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-using-playing-with-vr-glasses_1303-26851.jpg",
          imageAlt: "Luxury Automotive Dealership website mockup",
          titleImageSrc: "http://img.b2bpic.net/free-photo/plug-hybrid-electric-vehicle-close-up-ev-hybrid-car-logo_482257-118393.jpg",
          buttonText: "View Project",
        },
        {
          title: "High-End Art Gallery Website",
          description: "A sophisticated online platform for an art gallery, offering virtual exhibitions and immersive artwork browsing.",
          imageSrc: "http://img.b2bpic.net/free-photo/white-frames-lit-candles-arrangement_23-2149201957.jpg",
          imageAlt: "High-End Art Gallery Website mockup",
          titleImageSrc: "http://img.b2bpic.net/free-photo/blue-border-frame-white-backdrop_23-2148191122.jpg",
          buttonText: "View Project",
        },
      ]}
      title="Our Elite Project Showcase"
      description="Explore a selection of our finest work, demonstrating our commitment to cutting-edge design, seamless functionality, and exceptional user experiences across various industries."
      tag="Portfolio"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "CEO, TechInnovate Solutions",
          company: "TechInnovate Solutions",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-woman-with-speech-bubble_53876-119706.jpg",
          imageAlt: "Sarah Johnson",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "CTO, FutureWave Dynamics",
          company: "FutureWave Dynamics",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-professional-posing-office_1262-21170.jpg",
          imageAlt: "Michael Chen",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Marketing Director, Global Growth Inc.",
          company: "Global Growth Inc.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-with-laptop-coffee-shop_53876-15993.jpg",
          imageAlt: "Emily Rodriguez",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Product Manager, InnovateX",
          company: "InnovateX",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-glad-pretty-woman-dark-sweater-standing-near-lamps_114579-81875.jpg",
          imageAlt: "David Kim",
        },
        {
          id: "5",
          name: "Jessica Lee",
          role: "Brand Strategist, Visionary Brands",
          company: "Visionary Brands",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/sensual-blond-female-dressed-purple-jacket-isolated-dark-grey-background_613910-141.jpg",
          imageAlt: "Jessica Lee",
        },
        {
          id: "6",
          name: "Alex Miller",
          role: "UX Lead, PixelPerfect Studios",
          company: "PixelPerfect Studios",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-bearded-man-suit_23-2149705921.jpg",
          imageAlt: "Alex Miller",
        },
      ]}
      kpiItems={[
        {
          value: "100+",
          label: "Projects Delivered",
        },
        {
          value: "98%",
          label: "Client Satisfaction",
        },
        {
          value: "5X",
          label: "Avg. Conversion Increase",
        },
      ]}
      title="What Our Clients Say"
      description="Hear directly from businesses who have experienced exceptional growth and digital transformation with Vanguard Web Agency."
      tag="Testimonials"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Partner With Vanguard Web Agency"
      description="Ready to elevate your digital presence? Contact us today for a free consultation or a quote on your next project. Let's create something extraordinary together."
      imageSrc="http://img.b2bpic.net/free-photo/abstract-low-poly-background-with-connecting-dots-lines_1048-5910.jpg"
      imageAlt="Digital connection network"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Enter your email"
      buttonText="Send Message"
      termsText="By submitting this form, you agree to our privacy policy and terms of service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Vanguard Web Agency",
          items: [
            {
              label: "Professional Websites",
              href: "#services",
            },
            {
              label: "Animated Websites",
              href: "#services",
            },
            {
              label: "Landing Pages",
              href: "#services",
            },
            {
              label: "E-commerce Solutions",
              href: "#services",
            },
          ],
        },
        {
          title: "Quick Links",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Portfolio",
              href: "#portfolio",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Contact Info",
          items: [
            {
              label: "Email: Vanguardagency45@gmail.com",
              href: "mailto:Vanguardagency45@gmail.com",
            },
            {
              label: "WhatsApp: +33 780114553",
              href: "https://wa.me/33780114553",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Vanguard Web Agency. All rights reserved."
      bottomRightText="Crafted with passion by Vanguard Web Agency."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
