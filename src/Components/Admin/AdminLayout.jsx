
import React, { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

function AdminLayout() {

  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: "📊"
    },
    {
      name: "Manage Ice Cream",
      path: "/admin/manage-icecream",
      icon: "🍦"
    },
    {
      name: "Add Ice Cream",
      path: "/admin/add-icecream",
      icon: "➕"
    },
    {
      name: "Manage Orders",
      path: "/admin/manage-orders",
      icon: "📦"
    },
    {
      name: "View Users",
      path: "/admin/view-users",
      icon: "👥"
    }
  ]

 const handleLogout = () => {
  localStorage.removeItem("isAdminLoggedIn");
  navigate("/", { replace: true });
};

  const goToWebsite = () => {
    navigate("/")
  }

  return (

    <div className="min-h-screen bg-[#FFFAF5]">

      {/* HEADER */}

      <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-2xl text-[#6B352B]"
          >
            ☰
          </button>

          <div>
            <h1 className="text-2xl font-bold text-[#6B352B]">
              🍦 NBC
            </h1>

            <p className="text-sm text-[#A34E40]">
              Nothing Before Café
            </p>
          </div>

        </div>

        <div className="flex items-center gap-3">

          <span className="hidden sm:block text-[#542E26] font-medium">
            Administrator
          </span>

          {/* GO TO WEBSITE */}

          <button
            onClick={goToWebsite}
            className="bg-[#F9E8DF] text-[#6B352B] px-4 py-2 rounded-lg font-medium hover:bg-[#A34E40] hover:text-white transition"
          >
            Go to Website
          </button>

          {/* LOGOUT */}

          <button
            onClick={handleLogout}
            className="bg-[#6B352B] text-white px-5 py-2 rounded-lg hover:bg-[#A34E40] transition"
          >
            Logout
          </button>

        </div>

      </header>


      {/* MAIN LAYOUT */}

      <div className="flex">

        {/* SIDEBAR */}

        {sidebarOpen && (

          <aside className="w-64 min-h-screen bg-white shadow-md p-5">

            <h2 className="text-lg font-bold text-[#6B352B] mb-6">
              Admin Menu
            </h2>

            <nav className="space-y-3">

              {menuItems.map((item) => (

                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                      isActive
                        ? "bg-[#6B352B] text-white"
                        : "text-[#542E26] hover:bg-[#F9E8DF]"
                    }`
                  }
                >

                  <span className="text-xl">
                    {item.icon}
                  </span>

                  {item.name}

                </NavLink>

              ))}

            </nav>

          </aside>

        )}


        {/* PAGE CONTENT */}

        <main className="flex-1 p-6 min-w-0">

          <Outlet />

        </main>

      </div>

    </div>

  )
}

export default AdminLayout
