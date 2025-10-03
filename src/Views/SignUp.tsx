import { useForm } from "react-hook-form"
import { getIdTokenResult } from "firebase/auth"
import { Link, useNavigate } from "react-router"
import { auth } from "../firebase/firebase"
import { useAuthContext } from "../context/AuthContext"

export const SignUp = () => {
  interface Form {
    email: string
    password: string
    money: string
  }

  const { registerAction } = useAuthContext()

  const nav = useNavigate()
  const { register, handleSubmit } = useForm<Form>()

  const onSubmit = async (data: Form) => {
    const user = await registerAction({
      auth,
      email: data.email,
      password: data.password,
      money: data.money,
    })

    if (user) {
      const token = await getIdTokenResult(user)
      localStorage.setItem("token", token.token)
      nav("/")
    }
  }

  return (
    <div className="w-screen max-w-full h-screen max-h-screen flex justify-center items-center">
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
            className="w-56 h-8 rounded-[4px] p-2 border-2 border-[#999] focus:outline-none"
            placeholder="Contraseña"
          />
          <input
            {...register("money")}
            type="number"
            className="w-56 h-8 rounded-[4px] p-2 border-2 border-[#999] focus:outline-none"
            placeholder="Dinero inicial"
          ></input>
          <button className="bg-gray-900 p-4 rounded-md text-white">
            Registrarse
          </button>
          <Link to="/login">Ya tienes cuenta?</Link>
        </form>
      </div>
    </div>
  )
}
