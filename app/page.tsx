'use client'; // Required for using useState/useEffect in the Next.js App Router

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import type { SVGProps } from 'react';

// Local assets in /public/images to align with the project's setup
const IMAGE_YUGAN_OUTDOORS = "/images/yugan-outdoor.svg";
const IMAGE_YUGAN_INDOORS = "/images/yugan-dining.svg";

type IconComponent = (props: SVGProps<SVGSVGElement>) => React.ReactElement;

const iconBaseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const CalendarIcon: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...iconBaseProps} {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 11h18" />
  </svg>
);

const MapPinIcon: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...iconBaseProps} {...props}>
    <path d="M12 22s7-7.58 7-12a7 7 0 1 0-14 0c0 4.42 7 12 7 12Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const SmartphoneIcon: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...iconBaseProps} {...props}>
    <rect x="7" y="2" width="10" height="20" rx="2" />
    <path d="M11 18h2" />
  </svg>
);

const ChevronDownIcon: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...iconBaseProps} {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const HeartIcon: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...iconBaseProps} {...props}>
    <path d="M20.5 8.5a5.5 5.5 0 0 0-9.5-3.89A5.5 5.5 0 0 0 1.5 8.5c0 5.5 10.5 12 10.5 12s10.5-6.5 10.5-12Z" />
  </svg>
);

const SparklesIcon: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...iconBaseProps} {...props}>
    <path d="M12 2v6m3-3h-6" />
    <path d="M6 13a4 4 0 0 0 4 4 4 4 0 0 1 4 4" />
    <path d="M18 13a4 4 0 0 1-4 4 4 4 0 0 0-4 4" />
    <path d="m4 4 2.5 2.5L9 4" />
    <path d="m15 4 2.5 2.5L20 4" />
  </svg>
);

type EventCardProps = {
  icon: IconComponent;
  title: string;
  content: string;
};

// Component for the main event card (Updated for modern aesthetic)
const EventCard: React.FC<EventCardProps> = ({ icon: Icon, title, content }) => (
  <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.03] border-b-4 border-yellow-500/80">
    <Icon className="w-7 h-7 text-orange-700 mb-3" />
    <h3 className="text-xl font-bold text-gray-800 tracking-wide mb-1">{title}</h3>
    <p className="text-center text-gray-600 font-light">{content}</p>
  </div>
);

// Custom Divider Component
const Divider = () => (
  <div className="flex justify-center my-10">
    <div className="w-16 h-0.5 bg-yellow-500/70 rounded-full"></div>
  </div>
);

// Main Application Component (Exported as the default page component)
export default function Home() { 
  // Event details
  const eventDetails = {
    date: "Sunday, December 14, 2025",
    time: "Muhurtham: 10:45 AM - 11:45 AM", 
    venue: "Lakshmi Mahal, Pollachi",
    parents: "Arun & Suganya",
    phoneNumber: "+91 9741315394",
    mapLink: "https://maps.app.goo.gl/KcRvx8BgH7hNuy8m7",
    // --- UPDATED MAP EMBED CODE ---
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.0130955932673!2d77.02557657546448!3d10.656090161400996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba837f43bfffc57%3A0xf3f74f55f0fe37c8!2sLakshmi%20Mahal%20A%2FC!5e0!3m2!1sen!2sin!4v1763740996699!5m2!1sen!2sin",
  };

  // State for image parallax/scroll effect
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Colors & Styles (Traditional Saffron Palette)
  const theme = {
    primary: 'text-orange-700', // Deep Saffron for main text
    secondary: 'text-yellow-600', // Marigold Accent
    bg: 'bg-yellow-50', // Warm Ivory Background
    accent: 'bg-yellow-500', // Solid button color
  };

  return (
    <div className={`min-h-screen ${theme.bg} text-gray-800 font-sans`}>
      {/* 1. Hero Section - Main Image and Title */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        {/* Parallax Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-300"
          style={{
            backgroundImage: `url(${IMAGE_YUGAN_OUTDOORS})`,
            backgroundPosition: 'center 20%', 
            transform: `translateY(${scrollY * 0.4}px)`,
            zIndex: 1,
          }}
          aria-label="Photo of Yugan in a yellow cap outdoors"
        >
          {/* Darker Overlay for High Contrast and Elegance */}
          <div className="absolute inset-0 bg-gray-900/40"></div>
        </div>

        {/* Title Content */}
        <div className="relative z-10 text-center p-8 m-4 max-w-lg"> 
          <p className="text-xl sm:text-2xl font-light mb-2 text-white/90 tracking-widest">
            THE CEREMONY OF
          </p>
          <h1 className="text-6xl sm:text-9xl font-extrabold tracking-tighter text-white/90 mb-4 [text-shadow:_0_2px_4px_rgb(0_0_0_/_50%)]">
            Yugan
          </h1>
          <h2 className="text-2xl sm:text-3xl font-light text-yellow-400 py-2 inline-block border-t border-b border-yellow-400/50"> 
            Ear Piercing Function
          </h2>
          <p className="mt-6 text-xl sm:text-2xl font-medium text-white/90">
            {eventDetails.date}
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 animate-pulse z-10">
          <ChevronDownIcon className="w-10 h-10 text-white/90" />
        </div>
      </section>

      {/* 2. Invitation Message & Details */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto">
        <h3 className={`text-4xl font-extrabold text-center mb-4 ${theme.primary}`}>
            <SparklesIcon className="inline-block w-8 h-8 mr-2 -mt-1 text-yellow-500"/>
            An Invitation from the Family
        </h3>
        <p className="text-xl italic font-serif text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
          With immense joy and gratitude, we humbly request the honor of your presence and blessings
          at the sacred ear piercing ceremony of our beloved son, Yugan. Your attendance will make this milestone memorable.
        </p>

        {/* Invited By */}
        <div className="text-center mb-12">
          <h4 className="text-lg font-light text-gray-500 uppercase tracking-widest mb-1">
            Invited By
          </h4>
          <p className={`text-3xl font-bold ${theme.primary} tracking-tight`}>
            {eventDetails.parents}
          </p>
          <span className="text-md text-gray-500 block">(Parents of Yugan)</span>
        </div>

        <Divider />

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <EventCard
            icon={CalendarIcon}
            title="Date"
            content={eventDetails.date}
          />
          <EventCard
            icon={HeartIcon}
            title="Ceremony Time"
            content={eventDetails.time}
          />
          <EventCard
            icon={MapPinIcon}
            title="Venue"
            content={eventDetails.venue}
          />
        </div>
      </section>

      {/* 3. Photo Gallery Section (Responsive Image) */}
      <section className="relative py-16 px-4 md:px-8 overflow-hidden bg-white shadow-lg">
        <div className="max-w-4xl mx-auto flex justify-center items-center">
          <div className="w-full lg:w-3/4 rounded-[2.5rem] overflow-hidden shadow-2xl transform rotate-1 transition-all duration-700 hover:rotate-0 hover:scale-[1.03] border-4 border-yellow-200">
            <Image
              src={IMAGE_YUGAN_INDOORS}
              alt="Photo of Yugan looking cute at the dinner table"
              className="w-full h-auto object-cover"
              width={1200}
              height={800}
              priority={false}
              sizes="(max-width: 1024px) 100vw, 75vw"
            />
          </div>
        </div>
      </section>

      {/* 4. Location and Contact Section */}
      <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto">
        <h2 className={`text-4xl font-extrabold text-center mb-12 ${theme.primary}`}>
          <MapPinIcon className="inline-block w-8 h-8 text-yellow-500 mr-3 -mt-1"/>
          Where to Join Us
        </h2>
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Google Map Embed */}
          <div className="lg:w-2/3 h-96 rounded-2xl shadow-2xl overflow-hidden border-4 border-orange-300">
            <iframe
              title="Lakshmi Mahal Location"
              // Use the updated embed URL
              src={eventDetails.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Contact and RSVP */}
          <div className="lg:w-1/3 p-8 bg-white rounded-2xl shadow-2xl flex flex-col justify-between border-t-8 border-yellow-500">
            <div className="mb-8">
              <h3 className={`text-3xl font-bold mb-4 ${theme.primary}`}>
                Lakshmi Mahal
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Pollachi, Tamil Nadu, India
              </p>
              <a 
                href={eventDetails.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-yellow-600 hover:text-orange-700 font-semibold transition duration-300"
              >
                <MapPinIcon className="w-5 h-5 mr-1"/>
                Get Directions
              </a>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3 text-gray-700 justify-center lg:justify-start mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                  <SmartphoneIcon className="h-5 w-5" />
                </span>
                <div className="text-left">
                  <p className="text-sm uppercase tracking-widest text-gray-400">RSVP Contact</p>
                  <h3 className="text-2xl font-bold">Call Arun / Suganya</h3>
                </div>
              </div>
              <p className="text-lg font-light text-gray-500 mb-4 text-center lg:text-left">
                We look forward to hearing from you!
              </p>
              <a
                href={`tel:${eventDetails.phoneNumber.replace(/\s/g, '')}`}
                className={`flex flex-col items-center justify-center gap-1 w-full py-4 px-6 text-white text-xl font-bold rounded-xl transition duration-300 shadow-lg transform hover:scale-[1.02] ${theme.accent} hover:bg-yellow-600`}
              >
                Tap to Call
                <span className="text-base font-medium tracking-wide">{eventDetails.phoneNumber}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="py-10 text-center bg-gray-900 text-gray-400">
        <p className="text-lg font-light mb-1">
          With Love, Arun & Suganya.
        </p>
        <p className="text-sm">
          Seeking your gracious presence to shower blessings upon our little Prince Yugan.
        </p>
      </footer>
    </div>
  );
}