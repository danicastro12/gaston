import { Link } from "react-router"

export const Sidebar = ({ show }: { show: boolean }) => {
  return (
    <nav
      className={`${show ? "mx-[-300px]" : ""} fixed transition-all z-20 flex md:relative md:flex flex-col h-screen max-h-full w-72 shadow-2xl px-4 justify-center gap-16 rounded-r-xl bg-[#f8f8f8]`}
    >
      <Link to="/">
        <div className="flex items-baseline p-6 hover:cursor-pointer rounded-md transition-all">
          <i className="fa-solid fa-house fa-lg pr-4"></i>
          <span>Inicio</span>
        </div>
      </Link>

      <div className="flex items-baseline p-6 hover:cursor-pointer rounded-md transition-all">
        <Link to={"/bills"}>
          <i className="fa-solid fa-receipt fa-lg pr-4"></i>
          <span>Mis gastos</span>
        </Link>
      </div>

      <div className="flex items-baseline p-6 hover:cursor-pointer rounded-md transition-all">
        <Link to={"/income"}>
          <i className="fa-solid fa-wallet fa-lg pr-4"></i>
          <span>Ingresos</span>
        </Link>
      </div>

      <div className="flex items-baseline p-6 hover:cursor-pointer rounded-md transition-all">
        <i className="fa-solid fa-gear fa-lg pr-4"></i>
        <span>Configuración</span>
      </div>

      <div className="flex items-baseline p-6 hover:cursor-pointer rounded-md transition-all">
        <Link className="w-fit h-fit" to={"/vinculated"}>
          <i className="fa-solid fa-users fa-lg pr-4"></i>
          <span>Cuentas vinculadas</span>
        </Link>
      </div>
    </nav>
  )
}
