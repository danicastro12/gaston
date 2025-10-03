import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { useFetchSpents } from "../hooks/useFetchSpents"
import { Modal } from "../components/Modal/Modal"
import { useNavigate } from "react-router"
import { jwtDecode } from "jwt-decode"
import { User } from "firebase/auth"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "../firebase/firebase"
import { SpentTable } from "../components/Spent/SpentTable.tsx"

export const Spents = () => {
  const { spents } = useFetchSpents()
  const [isOpen, setIsOpen] = useState<boolean>(false)
  console.log(spents)
  const nav = useNavigate()

  useEffect(() => {
    const accessToken = localStorage.getItem("token")

    if (!accessToken) {
      nav("/register")
      return () => {}
    }

    onAuthStateChanged(auth, (user) => {
      const decodedToken = jwtDecode<User>(accessToken)

      if (user?.email !== decodedToken.email) {
        nav("/register")
      }
    })
  }, [nav])
  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  const modal = document.getElementById("modal")
  if (!modal) {
    return null
  }

  return (
    <>
      <SpentTable data={spents} />
      {isOpen &&
        createPortal(
          <Modal
            handleClose={() => {
              setIsOpen(false)
            }}
          ></Modal>,
          modal,
        )}
    </>
  )
}
