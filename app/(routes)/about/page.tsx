import React from "react";
import type { Metadata } from 'next';

const metadata: Metadata = {
  title: 'About Us | Trusted Web Hosting Provider with 99.9% Uptime',
  description:
    'Learn about our mission to provide lightning-fast, reliable, and secure hosting solutions. Backed by years of experience and expert support.',
  keywords: [
    'about web hosting company',
    'trusted hosting provider',
    'hosting company story',
    'about us hosting',
    'secure web hosting team',
    'best hosting service Baku',
  ],
  openGraph: {
    title: 'About Us | Trusted Web Hosting Provider with 99.9% Uptime',
    description:
      'Discover the story behind our hosting platform. Built on performance, trust, and innovation — your digital success starts here.',
    url: 'https://your-domain.com/about',
    siteName: 'YourHostingBrand',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Trusted Web Hosting Provider with 99.9% Uptime',
    description:
      'We’re on a mission to power websites with world-class hosting infrastructure and unbeatable support.',
  },
};
export default function AboutPage() {
    return (
        <>
            <section className="bg-gradient-to-r from-[#0B1C4D] to-[#0A2E83] py-24 relative">
                <div className="container mx-auto px-4">
                    <h1 className="text-white text-5xl font-bold mb-4">About Us</h1>
                    <p className="text-white text-lg max-w-2xl">
                        Lorem ipsum dolor sit amet, consectetuer adipiscing aenean commodo ligula ege.
                    </p>
                    <div className="mt-7">
                        <button className="border border-white text-white px-4 py-2 rounded">
                            Home <span className="text-blue-400">~ About Us</span>
                        </button>
                    </div>
                </div>


                <div className="absolute inset-0">
                    <div className="w-full h-full bg-[url('/hex-bg.svg')] bg-no-repeat bg-right opacity-10"></div>
                </div>
            </section>


            <section className="bg-white py-20">
                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">

                    <div className="border border-gray-200 p-7 w-fit shadow-sm hover:shadow-blue-400 transition duration-300">
                        <div className="mb-4">
                            <img src="https://html.designingmedia.com/buyhost/assets/images/aboutdetail-icon1.png" alt="Mission Icon" className="h-10 w-10 text-blue-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Mission</h3>
                        <p className="text-gray-600">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad ex ea commodo consequat.
                        </p>
                    </div>


                    <div className="border border-gray-200 p-7 w-fit shadow-sm hover:shadow-blue-400 transition duration-300">
                        <div className="mb-4">
                            <img src="https://html.designingmedia.com/buyhost/assets/images/aboutdetail-icon2.png" alt="Vision Icon" className="h-10 w-10 text-blue-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Vision</h3>
                        <p className="text-gray-600">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad ex ea commodo consequat.
                        </p>
                    </div>
                </div>
            </section>

            {/* <section className="max-w-7xl mx-auto bg-white h-7 py-20 justify-center items-center" >
                <div className="container mx-auto px-4">
                    <p>About Us</p>
                    <h1>Hosting Empowered</h1>
                    <p className="items-center justify-center">Our hosting solutions range from web hosting to blazing fast shared hosting.</p>
                </div>
                <div className="container mx-auto px-3 bg-gray-400 ">

                </div>
            </section> */}
             <section className="bg-[#f6f9fe] py-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
       
        <h2 className="text-3xl md:text-4xl font-bold text-[#0b1c4d] mb-4">
          Our Support knows No Boundaries
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
        </p>

       
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
          <div className="bg-white p-9 text-left rounded-md shadow-sm border border-gray-100 hover:shadow-blue-400 transition duration-300">
            <div className="mb-5">
              <img src="https://html.designingmedia.com/buyhost/assets/images/support-icon1.png" alt="World Icon" className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-[#0b1c4d] mb-2">We Host Worldwide</h3>
            <p className="text-gray-500 text-sm">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eignim
              fugiat nulla pariatur.
            </p>
          </div>

        
          <div className="bg-white p-9 text-left rounded-md shadow-sm border border-gray-100 hover:shadow-blue-400 transition duration-300">
            <div className="mb-5">
              <img src="https://html.designingmedia.com/buyhost/assets/images/support-icon2.png" alt="Texas Icon" className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-[#0b1c4d] mb-2">Texas Raised</h3>
            <p className="text-gray-500 text-sm">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </div>

        
          <div className="bg-white p-9 text-left rounded-md shadow-sm border border-gray-100 hover:shadow-blue-400 transition duration-300">
            <div className="mb-5">
              <img src="https://html.designingmedia.com/buyhost/assets/images/support-icon3.png" alt="Support Icon" className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-[#0b1c4d] mb-2">24/7/365 Support</h3>
            <p className="text-gray-500 text-sm">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eignim
              fugiat nulla pariatur.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="w-full">
     
      <div className="bg-gradient-to-r from-[#0b1c4d] to-[#0a2e83] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-y-7 text-center">
          <div>
            <h3 className="text-2xl font-bold">#1</h3>
            <p className="text-sm mt-1">Web Hosting<br />Provider</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">50+</h3>
            <p className="text-sm mt-1">Worldwide<br />Data Center</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">459K+</h3>
            <p className="text-sm mt-1">Supercharged<br />Websites</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">24/7</h3>
            <p className="text-sm mt-1">Real-time<br />Expert Support</p>
          </div>
        </div>
      </div>

     
      <div className="py-20 bg-white text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0b1c4d] mb-4">
          Our Global Partners
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-12">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore aeu fugiat nulla pariatur
          rui officia deserunt mollit anim id est laborum
        </p>

      
        <div className="grid grid-cols-2 md:grid-cols-4 gap-7 max-w-4xl mx-auto">
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner1.png" alt="Google Cloud" className="h-6 w-fit " />
          </div>
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner2.png" alt="DigitalOcean" className="h-6 w-fit" />
          </div>
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner3.png" alt="AWS" className="h-7 w-fit" />
          </div>
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner4.png" alt="Linode" className="h-7 w-fit" />
          </div>
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner5.png" alt="Vultr" className="h-7 w-fit" />
          </div>
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner6.png" alt="Malcare" className="h-7 w-fit" />
          </div>
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner7.png" alt="Cloudflare" className="h-7 w-fit" />
          </div>
          <div className="bg-[#f6f9fe] py-7 px-7 flex items-center justify-center rounded-md">
            <img src="https://html.designingmedia.com/buyhost/assets/images/partner8.png" alt="Object Cache Pro" className="h-7 w-fit" />
          </div>
        </div>
      </div>
    </section>
        </>
    );
}