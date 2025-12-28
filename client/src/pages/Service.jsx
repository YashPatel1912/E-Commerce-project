import { useAuth } from "../store/Token";

export const Service = () => {
  const { service } = useAuth();

  return (
    <section className="section-services">
      <div className="container">
        <h1 className="main-heading">Services</h1>

        <div className="container grid grid-three-cols">
          {service.map((curData, index) => {
            return (
              <div className="card" key={index}>
                <div className="card-img">
                  <img src="/images/design.png" alt="sevices" width={200} />
                </div>

                <div className="card-details">
                  <h2>{curData.service}</h2>
                  <p>{curData.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
