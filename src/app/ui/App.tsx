import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../../pages/home/Home";
import About from "../../pages/About/About";
import Contact from "../../pages/Contact/Contact";
import Layout from "../../widgets/layout/Layout";
import Section from "../../pages/section/Section";
import NotFound from "../../pages/Not Found/NotFound";
import { useState } from "react";
import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";

export default function App() {
  const [user, setUser] = useState<IUser | undefined>()

  return <AppContext.Provider value={{ user, setUser }}>
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="section/:slug" element={<Section />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </AppContext.Provider>
}