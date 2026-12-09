import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "../../widgets/layout/Layout";
import Home from "../../pages/home/Home";
import About from "../../pages/About/About";
import Auth from "../../pages/auth/Auth";
import NotFound from "../../pages/Not Found/NotFound";
import Profile from "../../pages/profile/Profile";
import Section from "../../pages/section/Section";
import Contact from "../../pages/Contact/Contact";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="auth" element={<Auth />} />
          <Route path="contact" element={<Contact />} />
          <Route path="profile" element={<Profile />} />
          <Route path="section/:slug" element={<Section />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}