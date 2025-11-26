import React from "react";
import Link from "next/link";
import Image from "next/image";
const footer = () => {
  return (
    <div>
      <footer className="bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 w-full py-10 md:py-16">
          <div className="grid md:grid-cols-3 gap-7">
            <div className="mb-10 block">
              <Link href="/">
                <Image
                  src="/logo.png"
                  alt="Logo"
                  width={120}
                  height={40}
                  priority
                ></Image>
              </Link>
              <p className="text-gray-400">
                lorem 150-250 words about the company lorem 150-250 words about
                the company lorem 150-250
              </p>
            </div>
            <div>
              <div className="flex gap-20">
                <div className="flex-1 md:flex-none">
                  <h4 className="mb-8 text-xl font-semibold text-white">
                    Links
                  </h4>
                  <ul className="list-item space-y-5 text-gray-500">
                    <li>
                      <Link href="/">Home</Link>
                    </li>
                    <li>
                      <Link href="/about">About Us</Link>
                    </li>
                    <li>
                      <Link href="/room">Rooms</Link>
                    </li>
                    <li>
                      <Link href="/contact">Contact Us</Link>
                    </li>
                  </ul>
                </div>
                <div className="flex-1 md:flex-none">
                  <h4 className="mb-8 text-xl font-semibold text-white">
                    Legal
                  </h4>
                  <ul className="list-item space-y-5 text-gray-500">
                    <li>
                      <Link href="#">Legal</Link>
                    </li>
                    <li>
                      <Link href="#">Term & Condition</Link>
                    </li>
                    <li>
                      <Link href="#">Payment Method</Link>
                    </li>
                    <li>
                      <Link href="#">Privacy Policy</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="">
              <h4 className="mb-8 text-xl font-semibold text-white">
                Newsletter
              </h4>
              <p className="text-gray-400">
                Subscribe to our newsletter to get the latest updates.
              </p>
              <form action="" className="mt-5">
                <div className="mb-5">
                  <input
                    type="text"
                    name="email"
                    className="w-full p-3 rounded-sm bg-white"
                    placeholder="jhondoe@gmail.com"
                  />
                </div>
                <button className="bg-orange-400 p-3 font-bold text-white w-full text-center rounded-sm hover:bg-orange-700">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto text-center text-base px-4 text-white border-t border-gray-700 py-6">
          &copy; Copyright 2025 | Coder Media | All Rights Reserved
        </div>
      </footer>
    </div>
  );
};

export default footer;
