
import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState("");
  const [dropdownPosition, setDropdownPosition] = useState({});

  const navbarRef = useRef(null);
  const buttonRefs = useRef({});

  // =====================================
  // ALL MAIN TOPICS AND THEIR DEMO PAGES
  // =====================================

  const menuItems = [
   
    // {
    //   title: "Conditional Rendering",
    //   icon: "🔀",
    //   items: [
    //     { name: "CR Demo 1", path: "/cr1" },
    //     { name: "CR Demo 2", path: "/cr2" },
    //     { name: "CR Demo 3", path: "/cr3" },
    //     { name: "Demo Navbar", path: "/demo-navbar" },
    //     { name: "Notification", path: "/notification" },
    //   ],
    // },

  

 
    {
      title: "useState",
      icon: "🔄",
      items: Array.from({ length: 13 }, (_, i) => ({
        name: `useState Demo ${i + 1}`,
        path: `/state${i + 1}`,
      })),
    },
    {
      title: "Events",
      icon: "🔄",
      items: Array.from({ length: 5}, (_, i) => ({
        name: `Event Demo ${i + 1}`,
        path: `/event${i + 1}`,
      })),
    },
    {
      title: "Form",
      icon: "🔄",
      items: Array.from({ length: 10}, (_, i) => ({
        name: `Form Demo ${i + 1}`,
        path: `/form${i + 1}`,
      })),
    },

    // ADD FUTURE TOPICS HERE
    // {
    //   title: "useEffect",
    //   icon: "⚡",
    //   items: [
    //     { name: "useEffect Demo 1", path: "/effect1" },
    //     { name: "useEffect Demo 2", path: "/effect2" },
    //   ],
    // },
  ];

  // =====================================
  // CLOSE DROPDOWN
  // =====================================

  const closeDropdown = () => {
    setOpenMenu(null);
    setSearch("");
  };

  // =====================================
  // DROPDOWN POSITION CALCULATION
  // =====================================

  const calculateDropdownPosition = (button) => {
    const rect = button.getBoundingClientRect();

    const width = Math.min(320, window.innerWidth - 24);

    const left = Math.max(
      12,
      Math.min(rect.left, window.innerWidth - width - 12)
    );

    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;

    const openUp =
      spaceBelow < 300 && spaceAbove > spaceBelow;

    const availableSpace = openUp ? spaceAbove : spaceBelow;

    const maxHeight = Math.max(
      120,
      Math.min(440, availableSpace - 12)
    );

    return {
      left,
      width,
      maxHeight,
      top: openUp ? "auto" : rect.bottom + 8,
      bottom: openUp
        ? window.innerHeight - rect.top + 8
        : "auto",
    };
  };

  // =====================================
  // TOGGLE TOPIC DROPDOWN
  // =====================================

  const toggleMenu = (title) => {
    if (openMenu === title) {
      closeDropdown();
      return;
    }

    const button = buttonRefs.current[title];

    if (!button) return;

    const position = calculateDropdownPosition(button);

    setDropdownPosition(position);
    setOpenMenu(title);
    setSearch("");
  };

  // =====================================
  // CLOSE WHEN CLICKING OUTSIDE
  // =====================================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        closeDropdown();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeDropdown();
      }
    };

    const handleResize = () => {
      closeDropdown();
    };

    const handlePageScroll = () => {
      closeDropdown();
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handlePageScroll);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);

      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handlePageScroll);
    };
  }, []);

  // =====================================
  // GET ACTIVE MENU
  // =====================================

  const activeMenu = menuItems.find(
    (menu) => menu.title === openMenu
  );

  const filteredItems = activeMenu
    ? activeMenu.items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  // =====================================
  // JSX
  // =====================================

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        /* MAIN NAVBAR */

        .rl-navbar {
          width: 100%;
          min-height: 76px;
          position: sticky;
          top: 0;
          z-index: 1000;

          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          box-shadow: 0 3px 12px rgba(15, 23, 42, 0.05);

          font-family: 'Lexend', sans-serif;
          overflow: visible;
        }

        /* NAVBAR INNER */

        .rl-navbar-inner {
          width: 100%;
          min-height: 76px;
          padding: 10px 25px;

          display: flex;
          align-items: center;
          gap: 25px;

          overflow: visible;
        }

        /* BRAND */

        .rl-brand {
          display: flex;
          align-items: center;
          gap: 10px;

          flex-shrink: 0;
          white-space: nowrap;

          color: #1e293b;
          font-size: 19px;
          font-weight: 700;
        }

        .rl-brand-logo {
          width: 42px;
          height: 42px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 11px;
          background: #eff6ff;

          font-size: 24px;
        }

        .rl-brand-subtitle {
          font-size: 9px;
          color: #94a3b8;
          font-weight: 500;
          letter-spacing: 1.2px;
          margin-top: 3px;
        }

        /* HORIZONTAL TOPIC MENU */

        .rl-menu {
          flex: 1;
          min-width: 0;

          display: flex;
          align-items: center;
          justify-content: flex-start;

          gap: 5px;
          flex-wrap: nowrap;

          overflow-x: auto;
          overflow-y: hidden;

          white-space: nowrap;
          padding: 6px 2px 10px;

          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 transparent;
        }

        .rl-menu::-webkit-scrollbar {
          height: 5px;
        }

        .rl-menu::-webkit-scrollbar-track {
          background: transparent;
        }

        .rl-menu::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }

        /* INDIVIDUAL TOPIC */

        .rl-topic {
          flex: 0 0 auto;
        }

        .rl-topic-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;

          padding: 11px 12px;

          border: none;
          border-radius: 8px;

          background: transparent;
          color: #475569;

          font-family: inherit;
          font-size: 13px;
          font-weight: 600;

          white-space: nowrap;
          cursor: pointer;

          transition: all 0.2s ease;
        }

        .rl-topic-btn:hover,
        .rl-topic-btn.selected {
          background: #eff6ff;
          color: #2563eb;
        }

        .rl-topic-icon {
          font-size: 15px;
        }

        .rl-arrow {
          font-size: 9px;
          transition: transform 0.2s ease;
        }

        .rl-topic-btn.selected .rl-arrow {
          transform: rotate(180deg);
        }

        /* DROPDOWN
           Rendered outside the horizontal scrolling menu.
           This prevents it from being clipped.
        */

        .rl-dropdown {
          position: fixed;

          display: flex;
          flex-direction: column;

          background: #ffffff;

          border: 1px solid #e2e8f0;
          border-radius: 13px;

          box-shadow: 0 15px 45px rgba(15, 23, 42, 0.18);

          z-index: 2000;
          overflow: hidden;

          font-family: 'Lexend', sans-serif;
        }

        /* DROPDOWN HEADER */

        .rl-dropdown-header {
          flex-shrink: 0;
          padding: 16px;

          border-bottom: 1px solid #f1f5f9;
          background: #ffffff;
        }

        .rl-dropdown-title {
          font-size: 15px;
          font-weight: 700;
          color: #1e293b;
        }

        .rl-dropdown-count {
          font-size: 11px;
          color: #94a3b8;
          margin-top: 4px;
        }

        /* SEARCH */

        .rl-search {
          width: 100%;
          margin-top: 12px;

          padding: 11px 12px;

          border: 1px solid #e2e8f0;
          border-radius: 8px;

          outline: none;

          font-family: inherit;
          font-size: 12px;

          background: #f8fafc;
          color: #334155;
        }

        .rl-search:focus {
          border-color: #3b82f6;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08);
        }

        /* SCROLLABLE DROPDOWN LIST */

        .rl-dropdown-list {
          flex: 1;
          min-height: 0;

          overflow-y: auto;
          overscroll-behavior: contain;

          padding: 7px;
        }

        .rl-dropdown-list::-webkit-scrollbar {
          width: 6px;
        }

        .rl-dropdown-list::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }

        /* LINKS */

        .rl-dropdown-link {
          display: flex;
          align-items: center;

          width: 100%;
          padding: 11px 12px;

          border-radius: 7px;

          text-decoration: none;
          color: #475569;

          font-size: 12px;
          font-weight: 500;

          transition: all 0.2s ease;
        }

        .rl-dropdown-link:hover {
          background: #f1f5f9;
          color: #2563eb;
        }

        .rl-dropdown-link.active {
          background: #eff6ff;
          color: #2563eb;
          font-weight: 700;
        }

        .rl-link-number {
          min-width: 27px;
          color: #94a3b8;
          font-size: 10px;
          font-weight: 600;
        }

        .rl-empty {
          padding: 25px 10px;
          text-align: center;
          color: #94a3b8;
          font-size: 12px;
        }

        /* MOBILE RESPONSIVENESS */

        @media (max-width: 900px) {

          .rl-navbar-inner {
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
            padding: 12px 16px 5px;
          }

          .rl-brand {
            font-size: 18px;
          }

          .rl-menu {
            width: 100%;
            flex: none;
            padding-bottom: 9px;
          }

        }

        @media (max-width: 500px) {

          .rl-navbar-inner {
            padding-left: 10px;
            padding-right: 10px;
          }

          .rl-brand {
            font-size: 16px;
          }

          .rl-brand-logo {
            width: 37px;
            height: 37px;
            font-size: 21px;
          }

          .rl-topic-btn {
            padding: 10px;
            font-size: 11px;
            gap: 5px;
          }

          .rl-dropdown-header {
            padding: 13px;
          }

        }

      `}</style>

      <nav className="rl-navbar" ref={navbarRef}>

        <div className="rl-navbar-inner">

          {/* BRAND */}

          <div className="rl-brand">

            <div className="rl-brand-logo">
              ⚛️
            </div>

            <div>
              React Learning

              <div className="rl-brand-subtitle">
                LEARNING DASHBOARD
              </div>
            </div>

          </div>

          {/* HORIZONTAL MAIN TOPICS */}

          <div
            className="rl-menu"
            onScroll={() => {
              if (openMenu) closeDropdown();
            }}
          >

            {menuItems.map((menu) => {

              const isOpen = openMenu === menu.title;

              return (

                <div className="rl-topic" key={menu.title}>

                  <button
                    ref={(element) => {
                      buttonRefs.current[menu.title] = element;
                    }}
                    className={`rl-topic-btn ${
                      isOpen ? "selected" : ""
                    }`}
                    onClick={() => toggleMenu(menu.title)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                  >

                    <span className="rl-topic-icon">
                      {menu.icon}
                    </span>

                    <span>
                      {menu.title}
                    </span>

                    <span className="rl-arrow">
                      ▼
                    </span>

                  </button>

                </div>

              );

            })}

          </div>

        </div>

        {/* DROPDOWN OUTSIDE HORIZONTAL MENU */}

        {activeMenu && (

          <div
            className="rl-dropdown"
            style={{
              left: dropdownPosition.left,
              width: dropdownPosition.width,
              maxHeight: dropdownPosition.maxHeight,
              top: dropdownPosition.top,
              bottom: dropdownPosition.bottom,
            }}
          >

            {/* DROPDOWN HEADER */}

            <div className="rl-dropdown-header">

              <div className="rl-dropdown-title">
                {activeMenu.icon} {activeMenu.title}
              </div>

              <div className="rl-dropdown-count">
                {activeMenu.items.length} available demos
              </div>

              <input
                className="rl-search"
                type="text"
                placeholder="Search demos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {/* DROPDOWN ITEMS */}

            <div className="rl-dropdown-list">

              {filteredItems.length > 0 ? (

                filteredItems.map((item, index) => (

                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `rl-dropdown-link ${
                        isActive ? "active" : ""
                      }`
                    }
                    onClick={closeDropdown}
                  >

                    <span className="rl-link-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {item.name}

                  </NavLink>

                ))

              ) : (

                <div className="rl-empty">
                  No demos found
                </div>

              )}

            </div>

          </div>

        )}

      </nav>
    </>
  );
};

export default Navbar;
