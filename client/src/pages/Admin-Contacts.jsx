import { useEffect, useState } from "react";
import { useAuth } from "../store/Token";
import { toast } from "react-toastify";

export const AdminContacts = () => {
  const { authorizationToken } = useAuth();
  const [contact, setContact] = useState([]);

  const ContactData = async () => {
    try {
      const response = await fetch("http://localhost:5000/admin/contact", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      const data = await response.json();
      setContact(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteData = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/admin/contacts/delete/${id}`,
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
        ContactData();
        toast.success(" Delete Successfully");
      }else {
        toast.error("Not deleted")
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    ContactData();
  }, []);

  return (
    <section className="admin-contacts-section">
      <h1>Admin Contact Data</h1>

      <div className="container admin-users-contact">
        {contact.map((curData, index) => {
          const { username, email, message, _id } = curData;
          return (
            <div key={index}>
              <p>{username}</p>
              <p>{email}</p>
              <p>{message}</p>
              <button className="btn" onClick={() => deleteData(_id)}>
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
