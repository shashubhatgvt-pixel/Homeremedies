import React, { useState } from "react";
import { Leaf, Menu, X, User as UserIcon, LogOut, Heart, BookOpen, Droplet, Sprout, ShieldAlert } from "lucide-react";
import { User } from "../types";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  user,
  onLoginClick,
  onLogout,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Leaf },
    { id: "remedies", label: "Home Remedies", icon: Heart },
    { id: "first-aid", label: "First Aid", icon: ShieldAlert },
    { id: "plants", label: "Medicinal Plants", icon: Sprout },
    { id: "ingredients", label: "Ingredients", icon: Droplet },
    { id: "sustainability", label: "Sustainability", icon: BookOpen },
  ];

  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-200/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button
              onClick={() => handleTabChange("home")}
              className="flex items-center gap-2 text-emerald-800 font-serif font-bold text-lg md:text-xl tracking-tight hover:opacity-90 transition-opacity"
              id="logo-button"
            >
              <div className="bg-emerald-100 p-1.5 rounded-xl text-emerald-700 shadow-xs">
                <Leaf className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <span className="leading-tight text-left">
                NCSC <span className="text-stone-500 font-sans font-medium text-xs block md:inline md:ml-1 md:border-l md:border-stone-300 md:pl-2">IKS Remedies Portal</span>
              </span>
            </button>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleTabChange(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800 shadow-xs border border-emerald-100"
                      : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-emerald-700" : "text-stone-400"}`} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Auth & User Panel */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3 bg-stone-50 py-1.5 pl-3 pr-2.5 rounded-full border border-stone-200/60">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-semibold text-stone-800 leading-none">{user.name}</span>
                  <span className="text-[10px] text-stone-400 leading-none mt-0.5">Scholar</span>
                </div>
                <button
                  onClick={() => handleTabChange("profile")}
                  className={`bg-emerald-100 text-emerald-800 h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
                    currentTab === "profile" ? "border-emerald-600" : "border-transparent"
                  } hover:bg-emerald-200 transition-all`}
                  title="View Profile"
                  id="profile-nav-btn"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>
                <button
                  onClick={onLogout}
                  className="p-1 text-stone-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                  title="Logout"
                  id="logout-btn"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-sm transition-all hover:shadow-md cursor-pointer"
                id="login-nav-btn"
              >
                <UserIcon className="h-4 w-4" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            {user && (
              <button
                onClick={() => handleTabChange("profile")}
                className="mr-3 bg-emerald-100 text-emerald-800 h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm border border-emerald-200"
              >
                {user.name.charAt(0).toUpperCase()}
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              aria-expanded="false"
              id="mobile-menu-toggle"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 shadow-lg animate-fadeIn">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-left text-base font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-50 text-emerald-900 border-l-4 border-emerald-600"
                      : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                  }`}
                >
                  <Icon className="h-5 w-5 text-emerald-600" />
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-4 pb-3 border-t border-stone-100">
            {user ? (
              <div className="px-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-100 text-emerald-800 h-10 w-10 rounded-full flex items-center justify-center font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-base font-semibold text-stone-800">{user.name}</div>
                    <div className="text-xs text-stone-500">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="px-4">
                <button
                  onClick={() => {
                    onLoginClick();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 w-full bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-3 rounded-xl font-medium shadow-sm"
                >
                  <UserIcon className="h-5 w-5" />
                  Sign In / Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
