import { useState } from "react"
import { Sidebar } from "../components/Sidebar/Sidebar"
import { Outlet } from "react-router"

export const Layout = () => {
  const [showSidebar, setShowSidebar] = useState(false)

  return (
    <>
      <button
        onClick={() => setShowSidebar(!showSidebar)}
        className="m-4 fixed z-30 md:hidden"
      >
        <i className="fa fa-solid fa-bars fa-lg"></i>
      </button>
      <div className="flex flex-row">
        <Sidebar show={showSidebar} />
        <main className="flex flex-1 flex-col justify-center items-center h-screen p-2 md:p-8">
          <Outlet />
        </main>
      </div>
    </>
  )
}
