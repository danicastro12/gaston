import { useForm } from "react-hook-form"
import { getIdTokenResult } from "firebase/auth"
import { useNavigate } from "react-router"
import { auth } from "../firebase/firebase"
import { useAuthContext } from "../context/AuthContext"
import { Link } from "react-router"
export const SignIn = () => {
  interface Form {
    email: string
    password: string
  }

  const { loginAction } = useAuthContext()

  const nav = useNavigate()
  const { register, handleSubmit } = useForm<Form>()

  const onSubmit = async (data: Form) => {
    const user = await loginAction({
      auth,
      email: data.email,
      password: data.password,
    })

    if (user) {
      const token = await getIdTokenResult(user)
      localStorage.setItem("token", token.token)
      nav("/")
    }
  }

  return (
    <div className="w-screen max-w-full h-screen max-h-screen flex flex-col justify-center items-center ">
      <h2 className="font-bold text-2xl pb-6">Bienvenido de nuevo!</h2>
      <div className="flex max-w-3xl min-w-xs">
        <form
          className="flex justify-center min-w-xs w-full items-center flex-col p-12 gap-16 shadow-lg bg-white text-black rounded-md"
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            {...register("email")}
            type="email"
            className="w-56 h-8 rounded-[4px] p-2 border-2 border-[#999] focus:outline-none"
            placeholder="Email"
          ></input>
          <input
            {...register("password")}
            type="password"
            className="w-56 h-8 rounded-[4px] p-2 focus:outline-none border-2 border-[#999]"
            placeholder="Contraseña"
          />
          <button className="bg-gray-900 p-4 rounded-md text-white focus:outline-none">
            Iniciar Sesion
          </button>
          <Link to="/register">No tienes cuenta?</Link>
        </form>
      </div>
    </div>
  )
}
