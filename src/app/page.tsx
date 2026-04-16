"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, Flame, Leaf, Smile, Star, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="layered-gradient"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Pam's Bagnet Kawali & Dinakdakan"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Authentic Bagnet & Dinakdakan"
      description="Experience the legendary crisp and flavor of traditional Filipino comfort food crafted with love."
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CQu1640CxD136eGvFtw87Qum1k/uploaded-1776332792873-auwwddg3.jpg",
          alt: "Customer",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CQu1640CxD136eGvFtw87Qum1k/uploaded-1776332932635-ltvf2kzg.png",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/middle-age-woman-having-fun-restaurant_23-2149237471.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-using-digital-tablet-cafe_1170-736.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/women-eating-traditional-italian-pizza-together_52683-110888.jpg",
          alt: "Customer",
        },
      ]}
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Crispy Perfection",
        },
        {
          type: "text",
          text: "Locally Sourced",
        },
        {
          type: "text",
          text: "Tradition Preserved",
        },
        {
          type: "text",
          text: "Freshly Cooked",
        },
        {
          type: "text",
          text: "Authentic Taste",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Our Culinary Commitment"
      metrics={[
        {
          icon: Star,
          label: "Years Tradition",
          value: "15+",
        },
        {
          icon: Flame,
          label: "Perfect Crunch",
          value: "100%",
        },
        {
          icon: Smile,
          label: "Happy Foodies",
          value: "5000+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Utensils,
          title: "Traditional Recipes",
          description: "Authentic preparation methods passed through generations.",
        },
        {
          icon: Leaf,
          title: "Farm-to-Table",
          description: "Only the freshest local ingredients for every plate.",
        },
        {
          icon: Award,
          title: "Master Craftsmanship",
          description: "Expertly fried to achieve the signature bagnet crunch.",
        },
      ]}
      title="Why Choose Us"
      description="We blend heritage techniques with the freshest ingredients for an unforgettable experience."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Bagnet Kawali",
          price: "₱160.00",
          imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-appetizing-dish-appetizing-dish-white-plate-dark-table_140725-122854.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Special Dinakdakan",
          price: "₱160.00",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CQu1640CxD136eGvFtw87Qum1k/uploaded-1776332932635-ltvf2kzg.png",
        },
        {
          id: "p3",
          name: "Crispy Bagnet Sisig",
          price: "₱160.00",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CQu1640CxD136eGvFtw87Qum1k/uploaded-1776333290522-sfe0co0a.jpg",
        },
        {
          id: "p4",
          name: "Crispy Pork Kare-Kare",
          price: "$18.00",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CQu1640CxD136eGvFtw87Qum1k/uploaded-1776333290522-sfe0co0a.jpg",
        },
        {
          id: "p5",
          name: "Dinakdakan Salad",
          price: "$11.00",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-veggie-dish-still-life_23-2151190803.jpg",
        },
        {
          id: "p6",
          name: "Bagnet Platter",
          price: "$25.00",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-food-arrangement-with-copy-space_23-2148725032.jpg",
        },
      ]}
      title="Our Signature Dishes"
      description="Discover our crowd-favorites, from the ultimate crispy bagnet to savory dinakdakan."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "solo",
          badge: "Solo",
          price: "$12.00",
          subtitle: "Perfect for one",
          features: [
            "1 Signature Dish",
            "Steamed Rice",
            "Dipping Sauce",
          ],
        },
        {
          id: "buddy",
          badge: "Buddy",
          price: "$22.00",
          subtitle: "Great for two",
          features: [
            "2 Signature Dishes",
            "Large Rice",
            "2 Drinks",
          ],
        },
        {
          id: "party",
          badge: "Party",
          price: "$55.00",
          subtitle: "Family Celebration",
          features: [
            "Large Platter",
            "Appetizers",
            "Rice & Drinks",
            "Free Dessert",
          ],
        },
      ]}
      title="Pricing Options"
      description="Flexible servings for solo diners, small groups, or large celebrations."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "Best Bagnet!",
          quote: "The crisp is unparalleled! Definitely coming back.",
          tag: "Regular",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-cute-brunette-woman-taking-selfie-with-yellow-fresh-pepper-recording-video_1258-203777.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/chinese-vegetable-stew-tofu-with-berry-rice_1339-8179.jpg?_wi=1",
          imageAlt: "happy customer dining restaurant",
        },
        {
          id: "2",
          name: "Michael C.",
          date: "Sep 2023",
          title: "Authentic Taste",
          quote: "Reminds me of home. Truly authentic flavor.",
          tag: "Visitor",
          avatarSrc: "http://img.b2bpic.net/free-photo/adults-enjoying-mexican-food_23-2149663869.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-market_53876-16596.jpg",
          imageAlt: "happy customer dining restaurant",
        },
        {
          id: "3",
          name: "Emily R.",
          date: "Aug 2023",
          title: "Dinakdakan Heaven",
          quote: "I love how creamy and spicy it is. Excellent!",
          tag: "Foodie",
          avatarSrc: "http://img.b2bpic.net/free-photo/business-people-dining-together-concept_53876-26275.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-appetizing-dish-appetizing-dish-white-plate-dark-table_140725-122854.jpg?_wi=2",
          imageAlt: "happy customer dining restaurant",
        },
        {
          id: "4",
          name: "David K.",
          date: "Jul 2023",
          title: "Great Portions",
          quote: "Always leave with a happy, full belly.",
          tag: "Family",
          avatarSrc: "http://img.b2bpic.net/free-photo/friends-eating-restaurant_23-2148006623.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/pork-food-barbecue-roasted-baby_1203-4339.jpg?_wi=2",
          imageAlt: "happy customer dining restaurant",
        },
        {
          id: "5",
          name: "Lisa M.",
          date: "Jun 2023",
          title: "Five Stars",
          quote: "Fresh ingredients and amazing service.",
          tag: "Regular",
          avatarSrc: "http://img.b2bpic.net/free-photo/women-eating-traditional-italian-pizza-together_52683-110888.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/sliced-meat-with-vegetables-inside-plate-dark-blue_140725-31929.jpg?_wi=2",
          imageAlt: "happy customer dining restaurant",
        },
      ]}
      title="What Our Foodies Say"
      description="Hear what our loyal customers have to say about the crispest bagnet in town."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer catering?",
          content: "Yes, we handle small to large events.",
        },
        {
          id: "f2",
          title: "Is your pork fresh?",
          content: "Absolutely, sourced daily for best crunch.",
        },
        {
          id: "f3",
          title: "Are you open daily?",
          content: "Yes, we are open 7 days a week.",
        },
      ]}
      title="Common Questions"
      description="Have questions? We've got the answers regarding our menu and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get In Touch"
      title="Visit Pam's Bagnet"
      description="Located in the heart of the city. Join us today for a crispy experience."
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/chinese-vegetable-stew-tofu-with-berry-rice_1339-8179.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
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
      bottomLeftText="© 2024 Pam's Bagnet Kawali"
      bottomRightText="All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
