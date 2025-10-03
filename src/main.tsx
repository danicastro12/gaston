import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Route, Routes } from "react-router"
import "./index.css"
import { AuthContextProvider } from "./context/AuthContext.tsx"
import { SignIn } from "./Views/SignIn.tsx"
import { SignUp } from "./Views/SignUp.tsx"
import { Vinculated } from "./Views/Vinculated.tsx"
import { Spents } from "./Views/Spents.tsx"
import { Incomes } from "./Views/Incomes.tsx"
import { Layout } from "./layouts/Layout.tsx"
import { Home } from "./Views/Home.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthContextProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/bills" element={<Spents />} />
            <Route path="/income" element={<Incomes />} />
            <Route path="/vinculated" element={<Vinculated />} />
          </Route>

          <Route path="/register" element={<SignUp />} />
          <Route path="/login" element={<SignIn />} />
        </Routes>
      </BrowserRouter>
    </AuthContextProvider>
  </StrictMode>,
)
