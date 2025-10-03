import { useAuthContext } from "../context/AuthContext.tsx"
import { useFetchMoney } from "../hooks/useGetBalance.tsx"
import { Spents } from "./Spents.tsx"

export const Home = () => {
  const { username, user } = useAuthContext()
  const { money, bills } = useFetchMoney(user.uid)
  return (
    <>
      <div className="my-6 text-center">
        <h1 className="text-3xl font-bold text-[#444]">
          Bienvenido
          <span className="text-[#f56c31]"> {username ? username : ""}</span>
        </h1>
        <p>Aqui podras ver tus movimientos mas recientes</p>
      </div>
      <div className="md:mx-6 flex flex-col md:flex-row gap-8 md:gap-16 justify-center items-center w-full">
        <Spents />
        <div className="flex flex-row md:flex-col md:gap-16">
          <div className="p-4 md:p-12 border-2 bg-white shadow-md rounded-md h-fit">
            <h2 className="text-xl md:text-2xl font-bold text-center">
              Dinero disponible
            </h2>
            <p className="text-bold text-xl md:text-2xl text-center">
              $ {money}
            </p>
          </div>

          <div className="p-4 md:p-12 border-2 bg-white shadow-md rounded-md h-fit">
            <h2 className="text-xl md:text-2xl font-bold text-center">
              Gasto semanal
            </h2>
            <p className="text-bold text-xl md:text-2xl text-center">
              $ {bills}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
