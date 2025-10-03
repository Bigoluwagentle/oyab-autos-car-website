import { useRouter } from "next/router";
import data from "../api/data.json";
import Header from "../Header";
import Footer from "../Footer";

function CarDetails() {
  function whatsapp(){
    const go = document.createElement("a");
    go.href = "https://wa.me/+2348034003361";
    go.target = "_blank";
    go.click();
    document.querySelector("body").appendChild(go);
    document.querySelector("body").removeChild(go);
  }
  const router = useRouter();
  const { id } = router.query;

  const car = data.find((item) => item.id === parseInt(id));

  if (!car) return <p>Loading...</p>;

  return (
    <div style={{textAlign: "center", marginTop: "150px" }}>
      <Header />
      <h1 style={{fontFamily: "Arial"}}>{car.name}</h1>
      <img
        src={car.image}
        alt={car.name}
        style={{ width: "80%", borderRadius: "10px" }}
      />
      <h2>Price: {car.price}</h2>
      <h4 style={{fontFamily: "verdana"}}>Location: University of Ibadan</h4>
      <li style={{fontFamily: "Arial", width: "80%", textAlign: "start", margin: "10px auto"}}>{car.description}</li>
      <li style={{fontFamily: "Arial", width: "80%", textAlign: "start", margin: "auto"}}>{car.description2}</li>
      <li style={{fontFamily: "Arial", width: "80%", textAlign: "start", margin: "10px auto"}}>{car.description3}</li>
      <li style={{fontFamily: "Arial", width: "80%", textAlign: "start", margin: "auto"}}>{car.description4}</li>
      <button
        onClick={whatsapp}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "rgb(79, 79, 219)",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Contact
      </button>
      <Footer />
    </div>
  );
}

export default CarDetails;
