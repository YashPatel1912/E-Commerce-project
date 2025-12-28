import { NavLink, Outlet, Navigate } from "react-router-dom";
import { FaUser, FaHome, FaListAlt } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { useAuth } from "../../store/Token";
import { toast } from "react-toastify";

export const AdminLayout = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (!user.isAdmin) {
    toast.error("Not Admin");

    
    return <Navigate to={"/"} />;
  }

  return (
    <>
      <header>
        <div className="container">
          <nav>
            <ul>
              <li>
                <NavLink to={"/admin/users"}>
                  <FaUser /> Users
                </NavLink>
              </li>
              <li>
                <NavLink to={"/admin/contact"}>
                  <FaMessage /> Contacts
                </NavLink>
              </li>
              <li>
                <NavLink to={"/admin/services"}>
                  <FaListAlt /> Services
                </NavLink>
              </li>
              <li>
                <NavLink to={"/"}>
                  <FaHome /> Home
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <Outlet />
    </>
  );
};
