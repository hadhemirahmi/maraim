import { RouterProvider, createBrowserRouter, Outlet } from "react-router-dom";
import LoginRegister from "./components/login";
import { useState } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Service from "./components/Service";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./ProtectedRoute";

// Layout doit recevoir les props depuis App
function Layout({ isAuthenticated, handleLogout }) {
  return (
    <>
      <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <main style={{ minHeight: "100vh", marginTop: "1rem" }}>
        <Outlet />
      </main>
    </>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [redirectPath, setRedirectPath] = useState("/services");

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Layout
          handleLogout={handleLogout}
          isAuthenticated={isAuthenticated}
        />
      ),
      children: [
        { index: true, element: <Home /> },
        { path: "about", element: <About /> },
        {
          path: "login",
          element: (
            <LoginRegister
              onLogin={handleLogin}
              redirectPath={redirectPath}
            />
          ),
        },
        { path: "contact", element: <Contact /> },
        {
          path: "services",
          element: (
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              element={<Service />}
              setRedirectPath={setRedirectPath} // corrigé ici
            />
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
