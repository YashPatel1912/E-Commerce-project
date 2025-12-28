import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../store/Token";

export const AdminUpdate = () => {
  const [data, setData] = useState([]);
  const param = useParams();
  console.log(param);

  const { authorizationToken } = useAuth();

  const getSingleUser = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/admin/users/${param.id}`,
        {
          body: "GET",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleUser();
  }, []);
  return (
    <section className="section-contact">
      <div className="contact-content">
        <h1 className="main-heading">Update User Data</h1>
      </div>
      <div className="container grid grid-two-cols">
        <section className="section-form">
          <form>
            <div>
              <label htmlFor="username">UserName</label>
              <input type="text" name="username" id="username" required />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                autoComplete="false"
              />
            </div>
            <div>
              <label htmlFor="mobile">Mobile</label>
              <input
                type="number"
                name="mobile"
                id="mobile"
                required
                autoComplete="false"
              />
            </div>
            <button>Update</button>
          </form>
        </section>
      </div>
    </section>
  );
};
