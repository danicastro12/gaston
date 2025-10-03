import { BrowserRouter } from "react-router"
import { Routes } from "react-router"
import "./App.css"
import { Home } from "./Views/Home.tsx"
import { Route } from "react-router"
import { Layout } from "./layouts/Layout.tsx"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
