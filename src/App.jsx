import { RouterProvider } from "react-router"
import Footer from "./components/footer.jsx"
import Header from "./components/header.jsx"
import router from "./routes/routes.js"


function App() {


  return (
    <RouterProvider router={router} >
      <Header />
      <Footer />
    </RouterProvider>
  )
}

export default App
