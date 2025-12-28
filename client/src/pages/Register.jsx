import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/Token";
import { toast } from "react-toastify";

export const Register = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    phone: "",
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

    try {
      const response = await fetch(`http://localhost:5000/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
      const res_data = await response.json();
      console.log("res", res_data);
      if (response.ok) {
        // store on data localStorage and pass data to Token.jsx
        storeTokenInLS(res_data.token);

        setUser({ username: "", email: "", phone: "", password: "" });
        toast.success("Registration successfully");
        navigate("/");
      } else {
        toast.error(
          res_data.extraDetails ? res_data.extraDetails : res_data.message
        );
      }
      console.log(response);
    } catch (error) {
      console.log("register", error);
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
                  src="/images/register.png"
                  alt="registration page"
                  width={500}
                  height={500}
                />
              </div>

              <div className="registration-form">
                <h1 className="main-heading mb-3">registration Form</h1>
                <br />

                <form onSubmit={handleFormSubmit}>
                  <div>
                    <label htmlFor="username">UserName</label>
                    <input
                      type="text "
                      name="username"
                      placeholder="username"
                      id="username"
                      required
                      autoComplete="false"
                      value={user.username}
                      onChange={handleInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="email">Email</label>
                    <input
                      type="email "
                      name="email"
                      placeholder="enter your email"
                      id="email"
                      required
                      autoComplete="false"
                      value={user.email}
                      onChange={handleInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="number "
                      name="phone"
                      placeholder="enter your phone"
                      id="phone"
                      required
                      autoComplete="false"
                      value={user.phone}
                      onChange={handleInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="password">PassWord</label>
                    <input
                      type="password"
                      name="password"
                      placeholder=" password"
                      id="password"
                      required
                      autoComplete="false"
                      value={user.password}
                      onChange={handleInput}
                    />
                  </div>
                  <br />
                  <button type="submit" className="btn btn-submit">
                    Register Now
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
