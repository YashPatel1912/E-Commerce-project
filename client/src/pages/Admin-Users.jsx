import { useEffect, useState } from "react";
import { useAuth } from "../store/Token";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";

export const AdminUsers = () => {
  const [user, setUsers] = useState([]);
  const { authorizationToken } = useAuth();

  const getAllUSerData = async () => {
    try {
      const response = await fetch("http://localhost:5000/admin/users", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const DeleteUser = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/admin/users/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );
      const data = await response.json();
      console.log(data);

      if (response.ok) {
        getAllUSerData();
        toast.success(" Delete Successfully");
      } else {
        toast.error("Not deleted");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllUSerData();
  });

  return (
    <section className="admin-users-section">
      <div className="container">
        <h1>Admin Users Data</h1>
      </div>
      <div className="container admin-users">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {user.map((curData, index) => {
              return (
                <tr key={index}>
                  <td>{curData.username}</td>
                  <td>{curData.email}</td>
                  <td>{curData.phone}</td>
                  <td>
                    <NavLink to={`/admin/contact`}>Edit</NavLink>
                  </td>
                  <td>
                    <button onClick={() => DeleteUser(curData._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
