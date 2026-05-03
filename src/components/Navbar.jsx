import React,{ useEffect, useMemo, useState, } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CreditCard,
  LogOut,
  Menu,
  Settings,
  User,
  X,
} from "lucide-react";
import LogoutBtn from "./LogoutBtn";
import { getAvatar } from "../appwrite/avatar";

const pillLinkBase =
  "rounded-xl px-3 py-1 text-sm font-medium transition-colors";

const pillLink = ({ isActive }) =>
  isActive
    ? `${pillLinkBase} bg-white text-zinc-800`
    : `${pillLinkBase} text-black hover:bg-white hover:text-zinc-800`;

const Navbar = React.memo(()=> {
  const authStatus = useSelector((state) => state.auth.status);
  const userData = useSelector((state) => state.auth.userData);

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsUserMenuOpen(false);
  }, [authStatus]);

  const navItems = useMemo(
    () => [
      { name: "All posts", slug: "/all-posts", active: true },
      { name: "My post", slug: "/my-posts", active: !!authStatus },
      { name: "Add posts", slug: "/add-posts", active: !!authStatus },
      { name: "Login", slug: "/login", active: !authStatus },
      { name: "Signup", slug: "/sign-up", active: !authStatus },
    ],
    [authStatus],
  );

  const visibleItems = navItems.filter((i) => i.active);

  const closeAll = () => {
    setIsMobileOpen(false);
    setIsUserMenuOpen(false);
  };

  return (
    <div className="relative w-full px-4 py-6">
      <div className="relative z-20 mx-auto flex h-14 w-full max-w-5xl items-center justify-between rounded-full bg-white/95 px-6 shadow-lg backdrop-blur">
        <div className="flex items-center gap-3">
          <motion.div
            className="h-8 w-8"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            whileHover={{ rotate: 10 }}
            transition={{ duration: 0.25 }}
          >
            <img
              src="https://i.pinimg.com/736x/7f/3b/fc/7f3bfce9bb3c6ad12ff97ed79d47c4b2.jpg"
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
          </motion.div>

          <Link to="/" className="text-lg font-semibold text-zinc-900">
            Blogify
          </Link>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {visibleItems.map((item) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              whileHover={{ scale: 1.03 }}
            >
              <NavLink to={item.slug} className={pillLink} onClick={closeAll}>
                {item.name}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {authStatus ? (
            <div className="relative hidden items-center gap-2 md:flex">
              <Link
                to="/profile"
                className="flex h-9 w-9 items-center justify-center rounded-full"
                onClick={closeAll}
              >
                <img
                  src={getAvatar(userData?.name)}
                  className="h-9 w-9 rounded-full border border-zinc-200 object-cover"
                  alt={userData?.name ? `${userData.name} avatar` : "avatar"}
                />
              </Link>

              <motion.button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                onClick={() => setIsUserMenuOpen((o) => !o)}
                whileTap={{ scale: 0.95 }}
                aria-expanded={isUserMenuOpen}
                aria-label="Open user menu"
              >
                <Menu className="h-5 w-5" />
              </motion.button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <>
                    <motion.button
                      type="button"
                      className="fixed inset-0 z-40 cursor-default"
                      onClick={() => setIsUserMenuOpen(false)}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      aria-label="Close menu overlay"
                    />
                  
                    { <motion.div
                      className="absolute right-0 top-12 z-50 w-42 overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900 shadow-xl"
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ type: "spring", damping: 22, stiffness: 320 }}
                    >
                      <div className="px-3 py-2">
                        <p className="text-sm font-semibold text-white">
                          {userData?.name || "Account"}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {userData?.email || ""}
                        </p>
                      </div>
                    

                      <div className="p-2 text-sm">
                        <Link
                          to="/profile"
                          onClick={closeAll}
                          className="flex items-center gap-2 rounded-xl px-1 py-1 text-white hover:bg-zinc-600"
                        >
                          <User className="h-4 text-white w-4" />
                          Profile
                        </Link>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-xl px-1 py-1 text-left text-white hover:bg-zinc-600"
                        >
                          <CreditCard className="h-4 text-white w-4" />
                          Billing
                        </button>
                        <Link
                          to="/editprofile"
                          onClick={closeAll}
                          className="flex items-center gap-2 rounded-xl px-1 py-1 text-white hover:bg-zinc-600"
                        >
                          <Settings className="h-4 text-white w-4" />
                          Settings
                        </Link>
                      </div>

                     <hr className="text-zinc-700"/>

                      <div className="p-1">
                        <div className="flex items-center gap-1 rounded-xl px-1 py-1 text-red-700 hover:bg-red-300">
                          <LogOut className="h-4 text-red-700 w-4" />
                          <LogoutBtn />
                        </div>
                      </div>
                    </motion.div> } 
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : null}

          <motion.button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 hover:bg-zinc-200 md:hidden"
            onClick={() => setIsMobileOpen((o) => !o)}
            whileTap={{ scale: 0.95 }}
            aria-expanded={isMobileOpen}
            aria-label={isMobileOpen ? "Close navigation" : "Open navigation"}
          >
            {isMobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-white px-6 pt-24 md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <motion.button
              type="button"
              className="absolute right-6 top-6 rounded-full p-2 hover:bg-zinc-100"
              onClick={() => setIsMobileOpen(false)}
              whileTap={{ scale: 0.95 }}
              aria-label="Close navigation"
            >
              <X className="h-6 w-6 text-zinc-900" />
            </motion.button>

            <div className="flex flex-col space-y-6">
              {visibleItems.map((item, i) => (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.08 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <NavLink
                    to={item.slug}
                    className="text-base font-medium text-zinc-900"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {item.name}
                  </NavLink>
                </motion.div>
              ))}

              {authStatus ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="pt-4"
                >
                  <Link
                    to="/profile"
                    className="flex items-center gap-3"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    <img
                      src={getAvatar(userData?.name)}
                      className="h-10 w-10 rounded-full border border-zinc-200 object-cover"
                      alt={userData?.name ? `${userData.name} avatar` : "avatar"}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-900">
                        {userData?.name || "Account"}
                      </p>
                      <p className="truncate text-xs text-zinc-500">
                        {userData?.email || ""}
                      </p>
                    </div>
                  </Link>

                  <div className="mt-6 flex items-center gap-2 rounded-2xl bg-zinc-50 px-4 py-3 text-zinc-800">
                    <LogOut className="h-4 w-4" />
                    <LogoutBtn />
                  </div>
                </motion.div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
})

export default Navbar;

