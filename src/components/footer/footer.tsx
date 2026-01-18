import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import React from "react";

export default function Footer() {
  return (
    <div>
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-1">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-black flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-xl font-bold text-black">ShopMart</span>
              </div>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Your one-stop destination for the latest technology, fashion,
                and lifestyle products. Quality guaranteed with fast shipping
                and excellent customer service.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>123 Shop Street, Cairo City, Egypt 12345</span>
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>(+20) 01093333333</span>
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>support@shopmart.com</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-black font-bold text-sm mb-4">SHOP</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/categories"
                  >
                    Electronics
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/categories"
                  >
                    Fashion
                  </Link>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/categories"
                  >
                    Home & Garden
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/categories"
                  >
                    Sports
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/categories"
                  >
                    Deals
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-black font-bold text-sm mb-4">
                CUSTOMER SERVICE
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/contact"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/help"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/track-order"
                  >
                    Track Your Order
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/returns"
                  >
                    Returns & Exchanges
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/size-guide"
                  >
                    Size Guide
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-black font-bold text-sm mb-4">ABOUT</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/about"
                  >
                    About shopmart
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/careers"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/press"
                  >
                    Press
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/investor-relations"
                  >
                    Investor Relations
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/sustainability"
                  >
                    Sustainability
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-black font-bold text-sm mb-4">POLICIES</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/privacy-policy"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/terms-of-service"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/cookie-policy"
                  >
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/shipping-policy"
                  >
                    Shipping Policy
                  </a>
                </li>
                <li>
                  <a
                    className="text-gray-600 text-sm hover:text-black transition-colors"
                    href="/refund-policy"
                  >
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
