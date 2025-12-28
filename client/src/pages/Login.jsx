import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/Token";
import { toast } from "react-toastify";

export const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const navigate = useNavigate();

  const { storeTokenInLS } = useAuth();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    // console.log(user);

    try {
      const response = await fetch(`http://localhost:5000/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const res_data = await response.json();
      if (response.ok) {
        // store on data localStorage and pass data to Token.jsx
        storeTokenInLS(res_data.token);

        setUser({ email: "", password: "" });
        toast.success("Login successfully");
        navigate("/");
      } else {
        toast.error(
          res_data.extraDetails ? res_data.extraDetails : res_data.message
        );
      }
      console.log(response);
    } catch (error) {
      console.log("Login", error);
    }
  };

  return (
    <>
      <section>
        <main>
          <div className="section-registration">
            <div className="container grid grid-two-cols">
              <div className="registration-image">
                <img
                  src="/images/login.png"
                  alt="login page"
                  width={400}
                  height={400}
                />
              </div>

              <div className="registration-form">
                <h1 className="main-heading mb-3">Login Form</h1>
                <br />

                <form onSubmit={handleFormSubmit}>
                  <div>
                    <label htmlFor="email">Email</label>
                    <input
                      type="email "
                      name="email"
                      placeholder="email"
                      id="email"
                      required
                      autoComplete="false"
                      value={user.email}
                      onChange={handleInput}
                    />
                  </div>

                  <div>
                    <label htmlFor="password">PassWord</label>
                    <input
                      type="password "
                      name="password"
                      placeholder="password"
                      id="password"
                      required
                      autoComplete="false"
                      value={user.password}
                      onChange={handleInput}
                    />
                  </div>

                  <br />
                  <button type="submit" className="btn btn-submit">
                    Login
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  );
};
