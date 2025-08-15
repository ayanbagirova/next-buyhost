'use client'
import { FaServer, FaShieldAlt, FaHeadset, FaGlobe, } from 'react-icons/fa';
import { MapPin, Phone, Mail } from 'lucide-react'
import { useState } from 'react';
import Image from 'next/image';
import main from "../../../public/banner-image1.jpg";
import image2 from "../../../public/banner-image2.jpg";
import { Globe } from 'lucide-react'
import grow from "../../../public/grow-image.jpg";




import type { Metadata } from 'next';

const metadata: Metadata = {
  title: 'Reliable Web Hosting Solutions | Fast & Secure Hosting Services',
  description:
    'Get blazing-fast, secure, and affordable web hosting tailored for businesses, startups, and developers. 24/7 support, 99.9% uptime, and scalable plans.',
  keywords: [
    'web hosting',
    'fast web hosting',
    'secure hosting',
    'affordable hosting plans',
    'managed hosting services',
    'hosting for startups',
    'VPS hosting',
    'cloud hosting',
    'dedicated server hosting',
    'hosting in Baku',
  ],
  openGraph: {
    title: 'Reliable Web Hosting Solutions | Fast & Secure Hosting Services',
    description:
      'Host your website with confidence. Enjoy high-speed servers, free SSL, daily backups, and expert support — everything your website needs.',
    url: 'https://your-domain.com',
    siteName: 'YourHostingBrand',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reliable Web Hosting Solutions | Fast & Secure Hosting Services',
    description:
      'Launch your site with the best hosting platform. Fast, secure, and scalable hosting for all business needs.',
  },
};

export default function Home() {
 
   const [selected, setSelected] = useState<keyof typeof data>('Asia');
  const plans = [
  {
    title: "Shared Hosting",
    price: "$19.99",
    description: "Fastest SSD based web hosting platform for your website.",
    period: "/month",
    features: [
      "Single Domain",
      "One Click Installs",
      "Unlimited Bandwidth",
      "SSL Certificate"
    ],
    icon: "https://html.designingmedia.com/buyhost/assets/images/plan-icon1.png",
    highlight: false
  },
  {
    title: "VPS Hosting",
    price: "$26.99",
    description: "Fastest SSD based web hosting platform for your website.",
    period: "/month",
    features: [
      "2 GB RAM",
      "2 Cores CPU",
      "120 GB Disk Space",
      "1.5 TB Bandwidth"
    ],
    icon: "https://html.designingmedia.com/buyhost/assets/images/plan-icon2.png",
    highlight: true
  },
  {
    title: "Dedicated Hosting",
    price: "$48.99",
    description: "Fastest SSD based web hosting platform for your website.",
    period: "/month",
    features: [
      "4 GB Memory",
      "2 Cores CPU",
      "0.5 TB Dsk (RAID-1)",
      "10 TB Bandwidth"
    ],
    icon: "https://html.designingmedia.com/buyhost/assets/images/plan-icon3.png",
    highlight: false
  }
]
 const extensions = [
    { name: '.com', price: '$10.99' },
    { name: '.shop', price: '$19.99' },
    { name: '.tech', price: '$16.99' },
    { name: '.fun', price: '$13.99' },
  ]
const features = [
  {
    icon: <FaServer size={32} className="text-blue-600" />,
    title: "99% Network Uptime",
    description: "Reliable connectivity with 99% uptime for seamless online operations.",
  },
  {
    icon: <FaShieldAlt size={32} className="text-blue-600" />,
    title: "Data Protection",
    description: "Data protection: safeguarding your information with robust security measures.",
  },
  {
    icon: <FaHeadset size={32} className="text-blue-600" />,
    title: "24/7 Tech Support",
    description: "Continuous support for swift resolution of technical issues, anytime, anywhere.",
  },
  {
    icon: <FaGlobe size={32} className="text-blue-600" />,
    title: "Free Domain Name",
    description: "Claim your free domain today and build your online presence!",
  },
];
const data = {
  Asia: {
    location: 'Australia',
    address: '121 King Street, Melbourne Victoria 3000 Australia',
    phone: '+61 3 8376 6284',
    email: 'info@buyhost.com',
    map: "https://html.designingmedia.com/buyhost/assets/images/data-map1.png",
  },
  Europe: {
    location: 'Germany',
    address: 'Berliner Allee 26, 40212 Düsseldorf',
    phone: '+49 211 123456',
    email: 'europe@buyhost.com',
    map: 'https://html.designingmedia.com/buyhost/assets/images/data-map2.png',
  },
  'United States': {
    location: 'New York, USA',
    address: '500 5th Ave, New York, NY 10110',
    phone: '+1 212-555-1234',
    email: 'us@buyhost.com',
    map: 'https://html.designingmedia.com/buyhost/assets/images/data-map3.png',
  },
  'Middle East': {
    location: 'Dubai, UAE',
    address: 'Downtown, Sheikh Mohammed Blvd',
    phone: '+971 4 555 1234',
    email: 'me@buyhost.com',
    map: 'https://html.designingmedia.com/buyhost/assets/images/data-map4.png',
  },
};
 
  return (
   
    <>
    <section className="bg-[#0b1e3b] relative overflow-hidden  w-fit py-20 px-15">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 justify-between items-center">
         
          <div className="text-white space-y-4">
            <p className="text-blue-400 text-sm font-semibold">30-Days Money Back Guarantee</p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Reliable Hosting Solutions Tailored for <br className="hidden md:block" /> Your Business Needs
            </h1>
            <p className="text-gray-300 text-base">
              Fully Customizable Linux & Windows Hosting <br />Enjoy the lowest prices in the industry.
            </p>
            <button className="mt-6 bg-blue-600 hover:bg-blue-700 transition text-white font-medium py-3 px-6 rounded">
              Get Started
            </button>
          </div>

        
          <div className="relative w-full flex justify-end">
          
            <div className="rounded-[3rem] overflow-hidden w-65 h-80 shadow-lg">
              <Image src={main} alt="Hosting Staff" className="w-full h-full object-cover" />
            </div>

           
            <div className="absolute -bottom-16 -left-10 w-60 h-50 rounded-[2rem] overflow-hidden shadow-lg">
              <Image src={image2} alt="Data Center" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    
     <section className="bg-[#f7f9fc] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1e3b]">Choose Your Hosting Plan</h2>
        <p className="text-gray-500 mt-3 mb-12">
          Empower Your Online Presence with Blazing Fast and Secure Web Hosting!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`
                relative bg-white rounded-xl p-8 text-center border transition
                ${plan.highlight
                  ? 'border-blue-600 shadow-xl scale-105 z-10'
                  : 'border-gray-200 shadow-sm hover:shadow-md'
                }
              `}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 text-xs font-semibold rounded-full shadow-md">
                  Most Popular
                </div>
              )}
              <div className="mb-6 flex justify-center">
                <img src={plan.icon} alt={plan.title} className="w-20 h-20 object-contain" />
              </div>
              <h3 className="text-xl font-semibold text-[#0b1e3b] mb-2">{plan.title}</h3>
              <p className="text-gray-500 mb-4">{plan.description}</p>
              <div className="text-[#2c67ff] text-2xl font-bold mb-1">
                {plan.price}
                <span className="text-base font-normal text-gray-500">{plan.period}</span>
              </div>

              <ul className="text-sm text-gray-700 space-y-1 mt-4 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="font-semibold">{feature}</li>
                ))}
              </ul>

              <button className={`mt-auto w-full py-2 px-6 rounded font-medium border transition ${
                plan.highlight
                  ? 'bg-blue-600 text-white hover:bg-#2c67ff'
                  : 'bg-white border-[#0b1e3b] text-[#0b1e3b] hover:bg-[#0b1e3b] hover:text-white'
              }`}>
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-[#0b1e3b] py-20 px-4 sm:px-6 lg:px-12 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
      
        <div className="flex-shrink-1 w-fit" >
          <img  src="https://html.designingmedia.com/buyhost/assets/images/domain-image.png" alt="Domain Search" className="w-72 sm:w-80" />
        </div>

       
        <div className="flex-1 w-full">
          <p className="text-blue-400 font-semibold text-sm mb-1">Domain Search</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Find Your Perfect Domain Name</h2>

         
          <div className="flex flex-col sm:flex-row gap-4 mb-6 w-full max-w-2xl">
            <div className="flex items-center bg-white rounded w-full px-4">
              <Globe className="text-gray-400 mr-2 w-5 h-5" />
              <input
                type="text"
                placeholder="Search domain name..."
                className="flex-1 py-3 px-2 text-black focus:outline-none"
              />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded text-white font-medium">
              Search
            </button>
            <button className="border border-white px-6 py-3 rounded text-white hover:bg-white hover:text-[#0b1e3b] transition">
              Transfer
            </button>
          </div>

         
          <div className="flex flex-wrap gap-4 mb-4">
            {extensions.map((ext, idx) => (
              <div
                key={idx}
                className="border border-gray-500 text-white rounded px-6 py-3 text-center flex flex-col items-center w-[100px]"
              >
                <span className="text-lg font-bold">{ext.name}</span>
                <span className="text-sm text-gray-300">{ext.price}</span>
              </div>
            ))}
          </div>

          <a href="#" className="text-blue-400 text-sm underline hover:text-blue-300">
            View All Pricing
          </a>
        </div>
      </div>
    </section>
       <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Web Hosting Features</h2>
        <p className="text-gray-600 mb-12">
          Our web hosting solutions come with a free domain, SSL certificate, professional email address, and privacy protection.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
     <section className="bg-white py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
      
        <div className="flex-1">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0A0E27] mb-6 leading-tight">
            Let’s Grow Your Business <br /> With Our Hosting
          </h2>
          <p className="text-gray-500 text-base mb-6 max-w-xl">
            Duis aute irure dolor in reprehenderit in voluptate velit dolore
            fugiat nulla pariatur rui officia deserunt mollit est laborum mo
            non recusandae.
          </p>

          <ul className="space-y-4 mb-8">
            <li className="flex items-start space-x-3">
              <div className="text-white bg-[#1863FF] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">›</div>
              <span className="text-gray-700 text-base">
                Reprehenderit in voluptate velit esse aut rerum.
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="text-white bg-[#1863FF] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">›</div>
              <span className="text-gray-700 text-base">
                Dolore aeu fugiat nulla pariatur rui officia occaesati.
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="text-white bg-[#1863FF] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">›</div>
              <span className="text-gray-700 text-base">
                Laborum molestiae non recusandae delectus.
              </span>
            </li>
          </ul>

          <button className="border-2 border-[#0A0E27] text-[#0A0E27] font-semibold px-6 py-3 rounded-md hover:bg-[#0A0E27] hover:text-white transition">
            Get Started
          </button>
        </div>

      
        <div className="flex-1 w-full">
          <Image
            src={grow}
            alt="Buyhost"
            width={800}
            height={600}
            className="w-full object-contain"
          />
        </div>
      </div>
    </section>
     <section className="bg-[#001B3A] py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-white text-3xl lg:text-4xl font-bold mb-2">Our Data Center Locations</h2>
        <p className="text-gray-300 text-base mb-12">
          You will find everything you need to deploy your service globally
        </p>

        <div className="flex flex-col lg:flex-row items-start gap-8">
         
          <div className="flex flex-col gap-4 w-full lg:w-1/4">
            {Object.keys(data).map((region) => (
              <button
                key={region}
                onClick={() => setSelected(region as keyof typeof data)}
                className={`flex justify-between items-center px-6 py-4 rounded-md text-left font-semibold transition ${
                  selected === region
                    ? 'bg-[#1863FF] text-white'
                    : 'bg-white text-black hover:bg-gray-100'
                }`}
              >
                {region}
                <span className="text-lg">›</span>
              </button>
            ))}
          </div>

         
          <div className="bg-white rounded-md p-8 w-full lg:w-3/4 flex flex-col lg:flex-row items-center gap-8">
            <div className="w-full lg:w-1/2">
              <img
                src={data[selected].map}
                alt={`${selected} Map`}
                width={500}
                height={300}
                className="w-full object-contain"
              />
            </div>
            <div className="text-left w-full lg:w-1/2">
              <h3 className="text-xl font-bold text-black mb-4">{data[selected].location}</h3>
              <ul className="space-y-3 text-[#1863FF] text-base">
                <li className="flex items-start gap-2">
                  <MapPin size={18} />
                  <span>{data[selected].address}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone size={18} />
                  <span>{data[selected].phone}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail size={18} />
                  <span>{data[selected].email}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    </>
  )
}
