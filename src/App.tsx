import { Navigate, Route, Routes } from "react-router"
import { ScrollManager } from "./components"
import { About, Archive, Fixtures, Home, NotFound, Tables } from "./views"

function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/results" element={<Fixtures />} />
        <Route path="/tables" element={<Tables />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </>
  )
}

export default App
