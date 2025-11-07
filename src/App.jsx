import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import CustomerTickets from "./components/CustomerTickets/CustomerTickets";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import { ToastContainer } from "react-toastify";

const customerTicketsPromise = fetch("/customerData.json").then((res) =>
  res.json()
);

function App() {
  const [selectedTickets, setSelectedTickets] = useState([]);
  //console.log(selectedTickets);
  const [countResolved, setCountResolved] = useState([]);

  const handleRemove = (c) => {
    const filterData = selectedTickets.filter((card) => card.id !== c.id);
    setSelectedTickets(filterData);
    setCountResolved([...countResolved, c]);
  };

  return (
    <>
      <Navbar></Navbar>
      <Banner
        selectedTickets={selectedTickets}
        countResolved={countResolved}
      ></Banner>
      <Suspense
        fallback={
          <div className="text-center">
            <span className="loading loading-infinity loading-xl"></span>
          </div>
        }
      >
        <CustomerTickets
          customerTicketsPromise={customerTicketsPromise}
          selectedTickets={selectedTickets}
          setSelectedTickets={setSelectedTickets}
          countResolved={countResolved}
          setCountResolved={setCountResolved}
          handleRemove={handleRemove}
        ></CustomerTickets>
      </Suspense>
      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
