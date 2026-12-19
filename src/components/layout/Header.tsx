"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import cx from "classnames";
import { ROUTES } from "@/constant/routes";
import { IMAGES } from "@/constant/constant";
import { contactLinks, navLinks } from "@/data";
import { useAuthStore, useAuthHydrated } from "@/store/authStore";
import { useBookingDraftStore } from "@/store/bookingDraftStore";
import { useBookingSearchStore } from "@/store/bookingSearchStore";
import { logoutUser } from "@/services/auth";
import { clearAuthCookie } from "@/utils/auth-cookie";
import { ArrowIcon, CloseIcon, MenuIcon } from "../shared/ui/Icons";
import LoadingSpinner from "../shared/ui/LoadingSpinner";

const SCROLL_THRESHOLD = 10;
const FILLED_HEADER_ROUTES = [
  ROUTES.LOGIN,
  ROUTES.SIGNUP,
  ROUTES.FORGOT_PASSWORD,
  ROUTES.SET_PASSWORD,
  ROUTES.VERIFY_EMAIL,
  ROUTES.BOOKINGS,
  ROUTES.MY_ACCOUNT,
  ROUTES.BOOKING_SUCCESS,
  ROUTES.BOOKING_FAILED,
];

const NAV_LINK_BASE =
  "whitespace-nowrap text-md font-medium uppercase tracking-[0.5px] transition-colors duration-300 hover:text-accent";

const BOOK_NOW_CLASS =
  "shrink-0 rounded-[9px] bg-accent px-6 py-3 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 hover:scale-105";

const MOBILE_BUTTON_BASE =
  "flex w-full items-center justify-center rounded-[9px] px-6 py-3.5 text-md font-semibold uppercase tracking-[1px] text-brand-dark";

const subscribeToScroll = (callback: () => void) => {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
};
const getScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getServerScrolled = () => false;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const clearDraft = useBookingDraftStore((state) => state.clearDraft);
  const hydrated = useAuthHydrated();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolled,
    getServerScrolled,
  );
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const isMenuOpen = menuPath === pathname;
  const isFilledHeaderRoute = FILLED_HEADER_ROUTES.some((route) =>
    pathname.startsWith(route),
  );

  const isSolid = isFilledHeaderRoute || scrolled || isMenuOpen;
  const isLoggedIn = hydrated && !!token;
  const authLabel = isLoggedIn ? "My Account" : "Log In";
  const authHref = isLoggedIn ? ROUTES.MY_ACCOUNT : ROUTES.LOGIN;

  const openMenu = () => setMenuPath(pathname);
  const closeMenu = () => setMenuPath(null);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      try {
        await logoutUser();
      } catch {}

      await clearAuthCookie();
      logout();
      clearDraft();
      useBookingSearchStore.getState().resetSearch();
      closeMenu();
      router.replace(ROUTES.HOME);
      router.refresh();
    } finally {
      // Header layout me persist karta hai, isliye reset zaroori hai
      setIsLoggingOut(false);
    }
  };

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    document.addEventListener("keydown", onKeyDown);

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuPath(null);
    };
    mediaQuery.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onChange);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cx(
        "fixed top-0 left-0 z-50 w-full transition-colors duration-300",
        isSolid ? "bg-background shadow-sm" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-19 w-full items-center justify-between px-6 sm:px-10">
        <Link
          href={ROUTES.HOME}
          aria-label="Dream Valley Retreat Home"
          onClick={closeMenu}
          className="relative shrink-0"
        >
          <Image
            src={IMAGES.LIGHT_LOGO}
            alt="Dream Valley Retreat"
            width={105}
            height={45}
            className={cx(
              "h-auto w-20 object-contain transition-opacity duration-300 lg:w-25.5",
              isSolid ? "opacity-0" : "opacity-100",
            )}
          />
          <Image
            src={IMAGES.DARK_LOGO}
            alt=""
            aria-hidden="true"
            width={105}
            height={45}
            className={cx(
              "absolute left-0 top-0 h-auto w-20 object-contain transition-opacity duration-300 lg:w-25.5",
              isSolid ? "opacity-100" : "opacity-0",
            )}
          />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cx(
                NAV_LINK_BASE,
                isSolid ? "text-brand" : "text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-4 sm:gap-6">
          <Link
            href={authHref}
            className={cx(
              NAV_LINK_BASE,
              "hidden lg:inline-block",
              isSolid ? "text-brand" : "text-white",
            )}
          >
            {authLabel}
          </Link>

          <Link
            href={ROUTES.BUNGALOWS}
            onClick={closeMenu}
            className={cx(
              BOOK_NOW_CLASS,
              "px-3 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm lg:px-6 lg:py-3 lg:text-md",
            )}
          >
            Book Now
          </Link>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={isMenuOpen ? closeMenu : openMenu}
            className={cx(
              "flex size-10 cursor-pointer items-center justify-center lg:hidden",
              isSolid ? "text-brand" : "text-white",
            )}
          >
            {isMenuOpen ? (
              <CloseIcon className="size-6" strokeWidth={1.5} />
            ) : (
              <MenuIcon className="size-6" />
            )}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-19 z-40 flex flex-col overflow-y-auto bg-background px-6 pb-8 pt-4 sm:px-10 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <li key={link.label} className="border-b border-line-light">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "flex items-center justify-between py-3.5 font-cormorant text-[22px] text-brand-dark transition-colors duration-200 hover:text-accent-dark",
                      active && "underline underline-offset-4",
                    )}
                  >
                    {link.label}
                    <ArrowIcon
                      aria-hidden="true"
                      className="h-4 w-4 text-current"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href={authHref}
              onClick={closeMenu}
              className={cx(MOBILE_BUTTON_BASE, "bg-accent")}
            >
              {authLabel}
            </Link>

            {isLoggedIn && (
              <button
                type="button"
                disabled={isLoggingOut}
                onClick={handleLogout}
                aria-busy={isLoggingOut}
                className={cx(
                  MOBILE_BUTTON_BASE,
                  "cursor-pointer gap-2 border border-brand-dark transition-colors duration-200 hover:bg-brand-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-60",
                )}
              >
                {isLoggingOut ? (
                  <>
                    <LoadingSpinner size={16} className="border-2" />
                    Logging out
                  </>
                ) : (
                  "Log out"
                )}
              </button>
            )}

            <Link
              href={ROUTES.CONTACT}
              onClick={closeMenu}
              className="mt-1 text-center text-sm font-medium text-brand-dark underline underline-offset-4 transition-colors duration-200 hover:text-accent-dark"
            >
              Contact &amp; Support
            </Link>
          </div>

          <div className="mt-auto flex flex-col gap-1 pt-10 text-xs text-brand-dark">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-accent-dark"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
