"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",          id: "#hero"},
        {
          name: "About",          id: "#about"},
        {
          name: "Menu",          id: "#products"},
        {
          name: "Custom Orders",          id: "#pricing"},
        {
          name: "Testimonials",          id: "#testimonials"},
        {
          name: "FAQ",          id: "#faq"},
        {
          name: "Contact",          id: "#contact"},
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg"
      logoAlt="Faith T Bakes logo"
      brandName="Faith T Bakes"
      button={{
        text: "Order Now",        href: "#contact"}}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "radial-gradient"}}
      title="Baked with Love, Delivered with Joy."
      description="Handcrafted treats for every occasion, from elegant celebrations to everyday indulgences, made with the finest ingredients and a touch of passion."
      leftCarouselItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg?_wi=1",          imageAlt: "Elegant tiered wedding cake with floral decorations"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg?_wi=1",          imageAlt: "Assortment of colorful french macarons"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg?_wi=1",          imageAlt: "Delicious fruit tart with fresh berries"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg?_wi=1",          imageAlt: "Stack of warm chocolate chip cookies"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg?_wi=2",          imageAlt: "Fresh strawberry shortcake with whipped cream"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg?_wi=2",          imageAlt: "Rustic artisan sourdough bread loaf"},
      ]}
      rightCarouselItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg?_wi=2",          imageAlt: "Variety of decorated cupcakes with colorful frosting"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg?_wi=2",          imageAlt: "Golden-brown flaky croissants on a cooling rack"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg?_wi=3",          imageAlt: "Warm cinnamon rolls with sweet vanilla glaze"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg?_wi=3",          imageAlt: "Assorted glazed donuts with sprinkles"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg?_wi=3",          imageAlt: "Rich fudgy chocolate brownies"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg?_wi=3",          imageAlt: "Basket of freshly baked soft dinner rolls"},
      ]}
      buttons={[
        {
          text: "View Our Menu",          href: "#products"},
        {
          text: "Place a Custom Order",          href: "#contact"},
      ]}
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg",          alt: "Happy woman enjoying a dessert"},
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg",          alt: "Man enjoying a pastry with coffee"},
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg",          alt: "Child excited about a cupcake"},
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg",          alt: "Group of friends sharing desserts"},
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg",          alt: "Excited young woman holding plate with cake"},
      ]}
      avatarText="Loved by sweet tooths everywhere!"
      marqueeItems={[
        {
          type: "text",          text: "Made with the finest ingredients"},
        {
          type: "text",          text: "Handcrafted with passion"},
        {
          type: "text",          text: "Baked fresh daily"},
        {
          type: "text",          text: "For every sweet occasion"},
        {
          type: "text",          text: "Delivering joy in every bite"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="About Us"
      title="Our Story: A Passion for Pastries and Perfect Moments"
      buttons={[
        {
          text: "Learn More About Our Journey",          href: "#"},
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      textboxLayout="default"
      useInvertedBackground={false}
      animationType="slide-up"
      features={[
        {
          id: "custom-cakes",          title: "Bespoke Cake Designs",          author: "Faith T. Owner",          description: "Collaborate with us to design the cake of your dreams, tailored to your theme, taste, and occasion. Every detail handcrafted.",          tags: [
            "Weddings",            "Birthdays",            "Anniversaries"],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg?_wi=4",          imageAlt: "Intricate custom cake with elegant detailing"},
        {
          id: "dessert-tables",          title: "Elegant Dessert Tables",          author: "Faith T. Owner",          description: "Impress your guests with a stunning array of mini desserts, cupcakes, and pastries, beautifully arranged for your event.",          tags: [
            "Catering",            "Events",            "Parties"],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg?_wi=4",          imageAlt: "Luxurious dessert table with assorted mini pastries"},
        {
          id: "corporate-gifts",          title: "Thoughtful Corporate Gifts",          author: "Faith T. Owner",          description: "Show appreciation to clients and employees with custom-branded baked gift boxes, a delicious way to leave a lasting impression.",          tags: [
            "Business",            "Appreciation",            "Branding"],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg?_wi=4",          imageAlt: "Custom corporate gift box filled with cookies and treats"},
      ]}
      title="Your Vision, Our Creation: Bringing Sweet Dreams to Life"
      description="From intricate wedding cakes to delightful dessert tables, we specialize in crafting custom baked goods that make every celebration unforgettable."
      tag="Our Services"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "cupcake-variety",          name: "Gourmet Cupcake Variety Pack",          price: "$28.00",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg?_wi=4",          imageAlt: "Assorted gourmet cupcakes with various frostings"},
        {
          id: "chocolate-fudge",          name: "Decadent Chocolate Fudge Cake",          price: "$45.00",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg?_wi=5",          imageAlt: "Rich slice of chocolate fudge cake with ganache"},
        {
          id: "berry-tart",          name: "Seasonal Berry Tart",          price: "$32.00",          imageAlt: "Fresh berry tart with a creamy custard filling",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg?_wi=5"},
        {
          id: "sourdough-bread",          name: "Artisan Sourdough Bread Loaf",          price: "$12.00",          imageAlt: "Crusty artisan sourdough bread loaf",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg?_wi=5"},
        {
          id: "cinnamon-rolls",          name: "Homemade Cinnamon Rolls (4-pack)",          price: "$18.00",          imageAlt: "Warm cinnamon rolls with generous glaze",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg?_wi=5"},
        {
          id: "sugar-cookies",          name: "Custom Iced Sugar Cookies (dozen)",          price: "$36.00",          imageAlt: "Beautifully decorated sugar cookies",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg?_wi=6"},
      ]}
      title="Our Delicious Creations: Freshly Baked Daily"
      description="Explore a selection of our most popular and beloved baked goods, crafted with care and the finest ingredients, fresh from our kitchen."
      tag="Our Menu"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "classic-celebration",          badge: "Popular",          badgeIcon: Sparkles,
          price: "From $150",          name: "Classic Celebration",          buttons: [
            {
              text: "Request Quote",              href: "#contact"},
          ],
          features: [
            "1 Custom Cake (8-inch)",            "1 Dozen Cupcakes",            "Standard Flavor Selection",            "Basic Design Elements",            "Local Delivery Included"],
        },
        {
          id: "grand-gala",          badge: "Premium",          badgeIcon: Award,
          price: "From $350",          name: "Grand Gala Package",          buttons: [
            {
              text: "Request Quote",              href: "#contact"},
          ],
          features: [
            "2-Tier Custom Cake",            "2 Dozen Specialty Cupcakes",            "1 Dozen Mini Tarts",            "Extended Flavor Options",            "Intricate Design Detailing",            "Priority Local Delivery"],
        },
        {
          id: "dessert-bar-deluxe",          badge: "Ultimate",          badgeIcon: Star,
          price: "From $600",          name: "Dessert Bar Deluxe",          buttons: [
            {
              text: "Request Quote",              href: "#contact"},
          ],
          features: [
            "3-Tier Custom Cake",            "3 Dozen Cupcakes (2 Flavors)",            "2 Dozen Mini Desserts (Assorted)",            "Full Flavor & Design Customization",            "Setup & Display Service",            "Premium Local Delivery"],
        },
      ]}
      title="Custom Order Packages: Tailored for Your Special Event"
      description="Choose from our curated packages or contact us for a personalized quote to make your celebration truly unique and delicious."
      tag="Pricing"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",          name: "Sarah J.",          handle: "@SweetToothSarah",          testimonial: "Faith T Bakes made the most incredible wedding cake for us! It was not only stunning but tasted absolutely divine. Our guests are still raving about it!",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg?_wi=6",          imageAlt: "Sarah J. smiling"},
        {
          id: "2",          name: "Mark R.",          handle: "@GourmetGuyMark",          testimonial: "I ordered a custom birthday cake, and Faith T Bakes exceeded all expectations. The detail was amazing, and the flavors were perfectly balanced. Highly recommend!",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-2vuictxc.jpg?_wi=6",          imageAlt: "Mark R. enjoying a pastry"},
        {
          id: "3",          name: "Emily C.",          handle: "@EventPlannerEm",          testimonial: "Their dessert table for my corporate event was a huge hit! Everything was fresh, beautifully presented, and incredibly delicious. Faith T Bakes is my go-to!",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302621-la6nkm16.jpg?_wi=6",          imageAlt: "Emily C. at an event"},
        {
          id: "4",          name: "David L.",          handle: "@DailyDoseOfDelight",          testimonial: "The cinnamon rolls are life-changing! Seriously, I grab them every weekend. Faith T Bakes brings so much joy with every bite. A true gem!",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qchra7ny.jpg?_wi=7",          imageAlt: "David L. smiling with baked goods"},
        {
          id: "5",          name: "Jessica M.",          handle: "@CakeLoverJess",          testimonial: "I'm so impressed with the quality and creativity. Every cake I've ordered has been a masterpiece. Faith T Bakes truly bakes with love!",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EGqVJbMEJcjP6xqFeVMmoTqKdp/uploaded-1780622302622-qxv5lfaw.jpg?_wi=7",          imageAlt: "Jessica M. with a beautiful cake"},
      ]}
      showRating={true}
      title="What Our Sweet Fans Say: Delightful Experiences"
      description="Hear from happy customers who've experienced the magic and deliciousness of Faith T Bakes for their special moments."
      tag="Testimonials"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",          title: "How far in advance should I place a custom order?",          content: "For custom cakes and large orders, we recommend placing your order at least 2-4 weeks in advance. During peak seasons (holidays, wedding season), 1-2 months notice is preferred to ensure availability."},
        {
          id: "2",          title: "Do you offer gluten-free or vegan options?",          content: "Yes, we offer a selection of delicious gluten-free and vegan options. Please specify your dietary requirements when placing your order, and we will do our best to accommodate. Note that our kitchen handles allergens."},
        {
          id: "3",          title: "What are your delivery options?",          content: "We offer local delivery within a 20-mile radius for a fee. Pickup from our kitchen is also available by appointment. For larger events, special delivery arrangements can be made. Contact us for details!"},
      ]}
      sideTitle="Sweet Answers to Your Questions"
      sideDescription="Find everything you need to know about our baking process, custom orders, delivery options, and more."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain"}}
      tag="Get in Touch"
      title="Let's Create Something Delicious Together!"
      description="Have a special request, want to place a large order, or just have a sweet question? We'd love to hear from you!"
      inputPlaceholder="Your Email Address"
      buttonText="Send Message"
      termsText="By submitting, you agree to our Terms & Conditions and Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Explore",          items: [
            {
              label: "Home",              href: "#hero"},
            {
              label: "About Us",              href: "#about"},
            {
              label: "Our Menu",              href: "#products"},
            {
              label: "Custom Orders",              href: "#pricing"},
          ],
        },
        {
          title: "Support",          items: [
            {
              label: "FAQ",              href: "#faq"},
            {
              label: "Contact Us",              href: "#contact"},
            {
              label: "Testimonials",              href: "#testimonials"},
          ],
        },
        {
          title: "Connect",          items: [
            {
              label: "Instagram",              href: "https://www.instagram.com/faithtbakes"},
            {
              label: "Facebook",              href: "#"},
            {
              label: "Email",              href: "mailto:info@faithtbakes.com"},
          ],
        },
      ]}
      bottomLeftText="© 2024 Faith T Bakes. All rights reserved."
      bottomRightText="Handcrafted with passion."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}