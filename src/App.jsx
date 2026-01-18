import { Routes, Route } from "react-router-dom";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetail";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<BlogList />} />
      <Route path="/blogs/:id" element={<BlogDetail />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;
