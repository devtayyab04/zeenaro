"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [shopOpen, setShopOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);

  const closeDropdowns = () => {
    setShopOpen(false);
    setPagesOpen(false);
  };

  const closeSidebars = () => {
    setCartOpen(false);
    setWishlistOpen(false);
  };

  useEffect(() => {
    if (cartOpen || wishlistOpen || menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [cartOpen, wishlistOpen, menuOpen]);

  return (
    <>
      {/* ================== GLASS BLUR NAVBAR ================== */}
      <header className="w-full fixed top-0 left-0 z-50">
        <div
          className="max-w-[1500px] mx-auto flex items-center justify-between py-6 px-6 md:px-10
                        bg-white/10 backdrop-blur-lg border-b border-white/20"
        >
          {/* LOGO */}
          <Link
            href="/"
            className="text-white text-3xl font-serif tracking-widest"
          >
            <span className="font-bold text-orange-400 underline">Z</span>eenaro
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center space-x-12 text-[15px] font-light text-white">
            <Link href="/" className="relative group">
              HOME
              <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {/* SHOP DROPDOWN */}
            <div className="relative">
              <div
                className="cursor-pointer"
                onClick={() => {
                  closeSidebars();
                  setShopOpen(!shopOpen);
                  setPagesOpen(false);
                }}
              >
                SHOP ▾
              </div>

              {shopOpen && (
                <div className="absolute top-[32px] left-0 bg-white/20 backdrop-blur-lg border border-white/30 shadow-xl p-5 w-[240px] text-[14px] space-y-3 z-[500] rounded-md text-white">
                  <Link href="/shop/mens" className="block hover:underline">
                    Men’s Fashion
                  </Link>
                  <Link href="/shop/womens" className="block hover:underline">
                    Women’s Fashion
                  </Link>
                  <Link href="/shop/kids" className="block hover:underline">
                    Kids
                  </Link>
                  <Link href="/shop/bags" className="block hover:underline">
                    Bags
                  </Link>
                  <Link href="/shop/shoes" className="block hover:underline">
                    Shoes
                  </Link>
                  <Link
                    href="/shop/accessories"
                    className="block hover:underline"
                  >
                    Accessories
                  </Link>
                  <Link
                    href="/shop/sale"
                    className="block hover:underline text-red-400 font-medium"
                  >
                    ⚡ Sale
                  </Link>
                </div>
              )}
            </div>

            <Link href="/blog" className="relative group">
              BLOG
              <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {/* PAGES DROPDOWN */}
            <div className="relative">
              <div
                className="cursor-pointer"
                onClick={() => {
                  closeSidebars();
                  setPagesOpen(!pagesOpen);
                  setShopOpen(false);
                }}
              >
                PAGES ▾
              </div>

              {pagesOpen && (
                <div className="absolute top-[32px] left-0 bg-white/20 backdrop-blur-lg border border-white/30 shadow-xl p-5 w-[240px] text-[14px] space-y-3 z-[500] rounded-md text-white">
                  <Link href="/about" className="block hover:underline">
                    ABOUT
                  </Link>
                  <Link href="/cart" className="block hover:underline">
                    CART
                  </Link>
                  <Link href="/checkout" className="block hover:underline">
                    CHECKOUT
                  </Link>
                  <Link href="/coming-soon" className="block hover:underline">
                    COMING SOON
                  </Link>
                  <Link href="/contact" className="block hover:underline">
                    CONTACT
                  </Link>
                  <Link href="/error" className="block hover:underline">
                    ERROR PAGE
                  </Link>
                  <Link href="/faqs" className="block hover:underline">
                    FAQS
                  </Link>
                  <Link href="/account" className="block hover:underline">
                    MY ACCOUNT
                  </Link>
                  <Link href="/tracking" className="block hover:underline">
                    ORDER TRACKING
                  </Link>
                  <Link href="/wishlist" className="block hover:underline">
                    WISHLIST
                  </Link>
                </div>
              )}
            </div>

            <Link href="/contact" className="relative group">
              CONTACT
              <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* RIGHT ACTION BUTTONS */}
          <div className="hidden lg:flex items-center space-x-8 text-[15px] tracking-wide text-white">
            <span
              onClick={() => {
                closeDropdowns();
                setWishlistOpen(true);
                setCartOpen(false);
              }}
              className="cursor-pointer hover:opacity-60"
            >
              WISHLIST (2)
            </span>

            <span
              onClick={() => {
                closeDropdowns();
                setCartOpen(true);
                setWishlistOpen(false);
              }}
              className="cursor-pointer hover:opacity-60"
            >
              CART (3)
            </span>

            <button
              onClick={() => {
                closeDropdowns();
                closeSidebars();
                setSearchOpen(!searchOpen);
              }}
              className="cursor-pointer hover:opacity-60"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-search-icon lucide-search"
              >
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden text-3xl text-white"
          >
            ☰
          </button>
        </div>
      </header>

      {/* ================== WISHLIST SIDEBAR ================== */}
      <div
        className={`fixed top-0 right-0 h-full w-[90%] max-w-[420px] bg-white/10 backdrop-blur-lg shadow-2xl transition-transform duration-500 z-[200] ${
          wishlistOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-6 text-xl font-light text-white">
          <span>Your Wishlist</span>
          <button
            onClick={() => setWishlistOpen(false)}
            className="text-3xl cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="px-6 space-y-6 text-[15px] text-white">
          <div className="flex justify-between">
            <div>
              <p>Leather Handbag</p>
              <p className="text-gray-300 text-sm">Wishlist item</p>
            </div>
            <button className="text-sm underline hover:text-white">
              Move to cart
            </button>
          </div>

          <div className="flex justify-between">
            <div>
              <p>Summer Dress</p>
              <p className="text-gray-300 text-sm">Wishlist item</p>
            </div>
            <button className="text-sm underline hover:text-white">
              Move to cart
            </button>
          </div>
        </div>
      </div>

      {/* ================== CART SIDEBAR ================== */}
      <div
        className={`fixed top-0 right-0 h-full w-[90%] max-w-[420px] bg-white/10 backdrop-blur-lg shadow-2xl transition-transform duration-500 z-[200] ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-6 text-xl font-light text-white">
          <span>Your Cart</span>
          <button
            onClick={() => setCartOpen(false)}
            className="text-3xl cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="px-6 space-y-6 text-[15px] text-white">
          <div className="flex justify-between">
            <div>
              <p>Growers cider</p>
              <p className="text-gray-300 text-sm">Brief description</p>
            </div>
            <p>$12</p>
          </div>

          <div className="flex justify-between">
            <div>
              <p>Fresh grapes</p>
              <p className="text-gray-300 text-sm">Brief description</p>
            </div>
            <p>$8</p>
          </div>

          <div className="flex justify-between">
            <div>
              <p>Heinz tomato ketchup</p>
              <p className="text-gray-300 text-sm">Brief description</p>
            </div>
            <p>$5</p>
          </div>

          <div className="flex justify-between pt-4 border-t border-white/30 text-[16px] font-medium">
            <span>Total (USD)</span>
            <span>$25</span>
          </div>

          <button className="w-full bg-white/20 text-white py-4 mt-4 tracking-wide hover:opacity-90">
            Continue to Checkout
          </button>
        </div>
      </div>

      {/* ================== BACKGROUND OVERLAY ================== */}
      {(cartOpen || wishlistOpen || menuOpen) && (
        <div
          onClick={() => {
            setCartOpen(false);
            setWishlistOpen(false);
            setMenuOpen(false);
          }}
          className="fixed inset-0 bg-black/20 backdrop-blur-md z-[100]"
        ></div>
      )}

      {(shopOpen || pagesOpen) && (
        <div
          onClick={() => {
            setShopOpen(false);
            setPagesOpen(false);
          }}
          className="fixed inset-0 z-[50]"
        ></div>
      )}
    </>
  );
};

export default Navbar;
