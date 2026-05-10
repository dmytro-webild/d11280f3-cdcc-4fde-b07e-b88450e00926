"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { CheckCircle, Clock, Eye, Shield, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="aurora"
        cardStyle="inset"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Vision",
          id: "about",
        },
        {
          name: "Systems",
          id: "features",
        },
        {
          name: "Proof",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Halioz"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Authority is Earned."
      description="Extreme ownership for leaders who demand operational silence and objective results."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-bearded-man-wearing-formal-clothes_273609-15323.jpg",
          alt: "Leadership",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5391.jpg",
          alt: "Leadership",
        },
        {
          src: "http://img.b2bpic.net/free-photo/this-is-businessman-which-you-can-trust_329181-15210.jpg",
          alt: "Leadership",
        },
        {
          src: "http://img.b2bpic.net/free-photo/successful-businesswoman-ready-challenges_1163-4336.jpg",
          alt: "Leadership",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-stylish-serious-bearded-male-wearing-elegant-suit-dark-background_613910-11332.jpg",
          alt: "Leadership",
        },
      ]}
      buttons={[
        {
          text: "Consult",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Operational Excellence",
        },
        {
          type: "text",
          text: "Objective Driven",
        },
        {
          type: "text",
          text: "Systemic Integrity",
        },
        {
          type: "text",
          text: "Data Precision",
        },
        {
          type: "text",
          text: "High Performance",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="The Halioz Standard"
      metrics={[
        {
          icon: Shield,
          label: "Operational Discipline",
          value: "100%",
        },
        {
          icon: Eye,
          label: "Radical Clarity",
          value: "True",
        },
        {
          icon: CheckCircle,
          label: "Low Friction",
          value: "Silent",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Extreme Ownership",
          description: "We take full responsibility for outcomes, never shifting blame.",
          imageSrc: "http://img.b2bpic.net/free-vector/mobile-app-concept_52683-5724.jpg",
        },
        {
          title: "Radical Clarity",
          description: "Plain English, hard data. We don't hide behind jargon.",
          imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3649.jpg",
        },
        {
          title: "Operational Discipline",
          description: "Rigorous systems that run without intervention.",
          imageSrc: "http://img.b2bpic.net/free-photo/aesthetic-background-with-gradient-neon-led-light-effect_53876-124182.jpg",
        },
      ]}
      title="Engineering Outcomes"
      description="We replace reaction with system design."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Alexander Thorne",
          role: "CEO",
          company: "Vertex",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-tilting-head-middle-aged-man-wearing-white-t-shirt-with-tie-crossing-hands-isolated-orange-wall_141793-83254.jpg",
        },
        {
          id: "2",
          name: "Elena Vance",
          role: "CTO",
          company: "Nexus",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-business-woman-white-shirt_23-2148095748.jpg",
        },
        {
          id: "3",
          name: "Marcus Sterling",
          role: "Founder",
          company: "Aeon",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-stylish-man-standing-room-white-shirt_1157-13679.jpg",
        },
        {
          id: "4",
          name: "Sarah Croft",
          role: "Operations",
          company: "Sentinel",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-person-alone-corridor-serious_1262-1042.jpg",
        },
        {
          id: "5",
          name: "Julian Dax",
          role: "Partner",
          company: "Ironclad",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-grey-haired-elderly-man-wearing-formal-suit_273609-5591.jpg",
        },
      ]}
      title="The Evidence"
      description="Voices that matter, results that speak."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: TrendingUp,
          title: "Growth",
          value: "3x",
        },
        {
          id: "m2",
          icon: Clock,
          title: "Saved",
          value: "2k hrs",
        },
        {
          id: "m3",
          icon: Zap,
          title: "Efficiency",
          value: "99%",
        },
      ]}
      title="High Status Output"
      description="By the numbers."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={true}
      names={[
        "Vertex",
        "Nexus",
        "Aeon",
        "Sentinel",
        "Ironclad",
        "Oculus",
        "Stratos",
      ]}
      title="Trusted Partners"
      description="Industry leaders, systemic change."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Inquiry"
      title="State Your Case."
      description="Serious inquiries only. We value brevity."
      imageSrc="http://img.b2bpic.net/free-photo/professional-young-woman-with-eyeglasses_23-2148452643.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Halioz"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "Vision",
              href: "#about",
            },
            {
              label: "Method",
              href: "#features",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
