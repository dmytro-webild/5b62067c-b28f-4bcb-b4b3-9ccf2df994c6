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
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#products",
        },
        {
          name: "Custom Orders",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/love-bakery_23-2147989464.jpg"
      logoAlt="Faith T Bakes logo"
      brandName="Faith T Bakes"
      button={{
        text: "Order Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="Baked with Love, Delivered with Joy."
      description="Handcrafted treats for every occasion, from elegant celebrations to everyday indulgences, made with the finest ingredients and a touch of passion."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cake-with-chocolate-topping-two-pine-cones-board-marble_114579-46474.jpg",
          imageAlt: "Elegant tiered wedding cake with floral decorations",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-muffins-with-marshmallows-mix-cookies-chocolate-waffles_141793-6727.jpg",
          imageAlt: "Assortment of colorful french macarons",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tart-with-profiteroles-top-with-whipped-cream_114579-64534.jpg",
          imageAlt: "Delicious fruit tart with fresh berries",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/classic-chocolate-chip-cookies-glass-milk-against-black-background_169016-25176.jpg",
          imageAlt: "Stack of warm chocolate chip cookies",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-delicious-dessert-with-raspberry_23-2148718707.jpg",
          imageAlt: "Fresh strawberry shortcake with whipped cream",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/breakfast-decoration-with-bread_23-2147672440.jpg",
          imageAlt: "Rustic artisan sourdough bread loaf",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/brightly-colored-cakes-refrigerator_1232-3406.jpg",
          imageAlt: "Variety of decorated cupcakes with colorful frosting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/hazelnut-cookies-with-hazelnuts-top-view_114579-9707.jpg",
          imageAlt: "Golden-brown flaky croissants on a cooling rack",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cinnamon-rolls-table_23-2148604545.jpg",
          imageAlt: "Warm cinnamon rolls with sweet vanilla glaze",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-donuts-with-topping-arrangement_23-2150705311.jpg",
          imageAlt: "Assorted glazed donuts with sprinkles",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-brownies-arrangement_23-2149349270.jpg",
          imageAlt: "Rich fudgy chocolate brownies",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/sweet-pastry-bread-slices-white-plate_114579-72047.jpg",
          imageAlt: "Basket of freshly baked soft dinner rolls",
        },
      ]}
      buttons={[
        {
          text: "View Our Menu",
          href: "#products",
        },
        {
          text: "Place a Custom Order",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/pretty-young-girl-with-dark-wavy-hairstyle-modern-makeup-stylish-earrings-beige-trench-coat-sitting-city-cafe-terrace-holding-piece-cheesecake_197531-24437.jpg",
          alt: "Happy woman enjoying a dessert",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-man-with-beard-holding-cake-slices-smiling-with-idea-question-pointing-finger-with-happy-face-number-one_839833-3170.jpg",
          alt: "Man enjoying a pastry with coffee",
        },
        {
          src: "http://img.b2bpic.net/free-photo/vertical-shot-happy-teenage-girl-refuses-eat-lollipop-beacause-wants-have-healthy-teeth-holds-tube-toothpaste-toothbrush-wears-casual-green-t-shirt-isolated-white-background_273609-61742.jpg",
          alt: "Child excited about a cupcake",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-women-with-delicious-food_23-2150215499.jpg",
          alt: "Group of friends sharing desserts",
        },
        {
          src: "http://img.b2bpic.net/free-photo/excited-young-woman-holding-plate-with-cake_1262-5022.jpg",
          alt: "Excited young woman holding plate with cake",
        },
      ]}
      avatarText="Loved by sweet tooths everywhere!"
      marqueeItems={[
        {
          type: "text",
          text: "Made with the finest ingredients",
        },
        {
          type: "text",
          text: "Handcrafted with passion",
        },
        {
          type: "text",
          text: "Baked fresh daily",
        },
        {
          type: "text",
          text: "For every sweet occasion",
        },
        {
          type: "text",
          text: "Delivering joy in every bite",
        },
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
          text: "Learn More About Our Journey",
          href: "#",
        },
      ]}
      description="At Faith T Bakes, we believe in the power of handcrafted goodness. Our journey began with a simple passion for baking and a desire to share joy through delicious treats. Every cake, cookie, and pastry is made with the highest quality ingredients, meticulous attention to detail, and a whole lot of love. We're dedicated to creating perfect moments and memorable celebrations, one delightful bite at a time. Join us in savoring the sweetness!"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "custom-cakes",
          title: "Bespoke Cake Designs",
          author: "Faith T. Owner",
          description: "Collaborate with us to design the cake of your dreams, tailored to your theme, taste, and occasion. Every detail handcrafted.",
          tags: [
            "Weddings",
            "Birthdays",
            "Anniversaries",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/choco-cake-getting-sliced-yummy-delicious-round-whole-designing-with-kumquats-nuts_140725-14886.jpg",
          imageAlt: "Intricate custom cake with elegant detailing",
        },
        {
          id: "dessert-tables",
          title: "Elegant Dessert Tables",
          author: "Faith T. Owner",
          description: "Impress your guests with a stunning array of mini desserts, cupcakes, and pastries, beautifully arranged for your event.",
          tags: [
            "Catering",
            "Events",
            "Parties",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/cupcake-still-life_23-2148097826.jpg",
          imageAlt: "Luxurious dessert table with assorted mini pastries",
        },
        {
          id: "corporate-gifts",
          title: "Thoughtful Corporate Gifts",
          author: "Faith T. Owner",
          description: "Show appreciation to clients and employees with custom-branded baked gift boxes, a delicious way to leave a lasting impression.",
          tags: [
            "Business",
            "Appreciation",
            "Branding",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-valentines-day-presents-with-ring-dark-brown-background-love-couple-color-gift-marriage-holiday_140725-158003.jpg",
          imageAlt: "Custom corporate gift box filled with cookies and treats",
        },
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
          id: "cupcake-variety",
          name: "Gourmet Cupcake Variety Pack",
          price: "$28.00",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-rainbow-cupcake-still-life_23-2150423800.jpg",
          imageAlt: "Assorted gourmet cupcakes with various frostings",
        },
        {
          id: "chocolate-fudge",
          name: "Decadent Chocolate Fudge Cake",
          price: "$45.00",
          imageSrc: "http://img.b2bpic.net/free-photo/portioned-chocolate-cake-garnished-with-chocolate-syrup-berries_140725-5050.jpg",
          imageAlt: "Rich slice of chocolate fudge cake with ganache",
        },
        {
          id: "berry-tart",
          name: "Seasonal Berry Tart",
          price: "$32.00",
          imageAlt: "Fresh berry tart with a creamy custard filling",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-cheese-cupcakes-with-fruit-jelly-fruits-wooden-plate_181624-22581.jpg",
        },
        {
          id: "sourdough-bread",
          name: "Artisan Sourdough Bread Loaf",
          price: "$12.00",
          imageAlt: "Crusty artisan sourdough bread loaf",
          imageSrc: "http://img.b2bpic.net/free-photo/soft-pie-slices-with-black-sultana-wooden-board_114579-61974.jpg",
        },
        {
          id: "cinnamon-rolls",
          name: "Homemade Cinnamon Rolls (4-pack)",
          price: "$18.00",
          imageAlt: "Warm cinnamon rolls with generous glaze",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cinnamon-roll-blueberries_23-2148904735.jpg",
        },
        {
          id: "sugar-cookies",
          name: "Custom Iced Sugar Cookies (dozen)",
          price: "$36.00",
          imageAlt: "Beautifully decorated sugar cookies",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-drinks-coffee-with-cream-eats-christmas-macarons-cafe-outside_169016-55064.jpg",
        },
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
          id: "classic-celebration",
          badge: "Popular",
          badgeIcon: Sparkles,
          price: "From $150",
          name: "Classic Celebration",
          buttons: [
            {
              text: "Request Quote",
              href: "#contact",
            },
          ],
          features: [
            "1 Custom Cake (8-inch)",
            "1 Dozen Cupcakes",
            "Standard Flavor Selection",
            "Basic Design Elements",
            "Local Delivery Included",
          ],
        },
        {
          id: "grand-gala",
          badge: "Premium",
          badgeIcon: Award,
          price: "From $350",
          name: "Grand Gala Package",
          buttons: [
            {
              text: "Request Quote",
              href: "#contact",
            },
          ],
          features: [
            "2-Tier Custom Cake",
            "2 Dozen Specialty Cupcakes",
            "1 Dozen Mini Tarts",
            "Extended Flavor Options",
            "Intricate Design Detailing",
            "Priority Local Delivery",
          ],
        },
        {
          id: "dessert-bar-deluxe",
          badge: "Ultimate",
          badgeIcon: Star,
          price: "From $600",
          name: "Dessert Bar Deluxe",
          buttons: [
            {
              text: "Request Quote",
              href: "#contact",
            },
          ],
          features: [
            "3-Tier Custom Cake",
            "3 Dozen Cupcakes (2 Flavors)",
            "2 Dozen Mini Desserts (Assorted)",
            "Full Flavor & Design Customization",
            "Setup & Display Service",
            "Premium Local Delivery",
          ],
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
          id: "1",
          name: "Sarah J.",
          handle: "@SweetToothSarah",
          testimonial: "Faith T Bakes made the most incredible wedding cake for us! It was not only stunning but tasted absolutely divine. Our guests are still raving about it!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-thinking_23-2147611625.jpg",
          imageAlt: "Sarah J. smiling",
        },
        {
          id: "2",
          name: "Mark R.",
          handle: "@GourmetGuyMark",
          testimonial: "I ordered a custom birthday cake, and Faith T Bakes exceeded all expectations. The detail was amazing, and the flavors were perfectly balanced. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-sports-man-funny-expression_1194-3336.jpg",
          imageAlt: "Mark R. enjoying a pastry",
        },
        {
          id: "3",
          name: "Emily C.",
          handle: "@EventPlannerEm",
          testimonial: "Their dessert table for my corporate event was a huge hit! Everything was fresh, beautifully presented, and incredibly delicious. Faith T Bakes is my go-to!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-middle-age-woman-party-hat-holding-paper-bag-with-gifts-holding-birthday-cake-cash-smiling-broadly_141793-107856.jpg",
          imageAlt: "Emily C. at an event",
        },
        {
          id: "4",
          name: "David L.",
          handle: "@DailyDoseOfDelight",
          testimonial: "The cinnamon rolls are life-changing! Seriously, I grab them every weekend. Faith T Bakes brings so much joy with every bite. A true gem!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-excited-joyful-young-pretty-girl-blue-shirt-expressing-positivity-having-fun-camera-with-donuts-eyes-isolated-pink-background-happy-childhood-with-tasty-dessert-place-fot-text_197531-3576.jpg",
          imageAlt: "David L. smiling with baked goods",
        },
        {
          id: "5",
          name: "Jessica M.",
          handle: "@CakeLoverJess",
          testimonial: "I'm so impressed with the quality and creativity. Every cake I've ordered has been a masterpiece. Faith T Bakes truly bakes with love!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-applying-cream-baked-cookies-baking-tray_23-2148027925.jpg",
          imageAlt: "Jessica M. with a beautiful cake",
        },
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
          id: "1",
          title: "How far in advance should I place a custom order?",
          content: "For custom cakes and large orders, we recommend placing your order at least 2-4 weeks in advance. During peak seasons (holidays, wedding season), 1-2 months notice is preferred to ensure availability.",
        },
        {
          id: "2",
          title: "Do you offer gluten-free or vegan options?",
          content: "Yes, we offer a selection of delicious gluten-free and vegan options. Please specify your dietary requirements when placing your order, and we will do our best to accommodate. Note that our kitchen handles allergens.",
        },
        {
          id: "3",
          title: "What are your delivery options?",
          content: "We offer local delivery within a 20-mile radius for a fee. Pickup from our kitchen is also available by appointment. For larger events, special delivery arrangements can be made. Contact us for details!",
        },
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
        variant: "plain",
      }}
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
          title: "Explore",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Menu",
              href: "#products",
            },
            {
              label: "Custom Orders",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "https://www.instagram.com/faithtbakes",
            },
            {
              label: "Facebook",
              href: "#",
            },
            {
              label: "Email",
              href: "mailto:info@faithtbakes.com",
            },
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
