import "bootstrap/dist/css/bootstrap.css"
import "bootstrap-icons/font/bootstrap-icons.css"
import {BrowserRouter, Route, Routes, Link} from "react-router-dom"
import Display from "./comps/Display"
import Insert from "./comps/Insert"
import Delete from "./comps/Delete"
import Update from "./comps/Update"
function App() {
  return (
    <>
      <div className="container bg-finfo-subtle">
        <BrowserRouter>
          <nav className="navbar">
            <ul className="nav">
              <li className="nav-item">
                <Link to="/" className="nav-link">DISPLAY BOOKS</Link>
              </li>
              <li className="nav-item">
                <Link to="/ins" className="nav-link">ADD BOOK</Link>
              </li>
              <li className="nav-item">
                <Link to="/del" className="nav-link">REMOVE BOOK</Link>
              </li>
              <li className="nav-item">
                <Link to="/upd" className="nav-link">UPDATE BOOK</Link>
              </li>
            </ul>
          </nav>
          <Routes>
            <Route path="/" element={<Display />} />
            <Route path="/ins" element={<Insert />} />
            <Route path="/del" element={<Delete />} />
            <Route path="/upd" element={<Update />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
