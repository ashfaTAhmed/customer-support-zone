import React from "react";
import { toast } from "react-toastify";

const CustomerTicketsCards = ({
  customerTicket,
  selectedTickets,
  setSelectedTickets,
}) => {
  const handleCustomerTicket = (customerData) => {
    //console.log(customerData);

    const alreadyAdded = selectedTickets.find(
      (ticket) => ticket.id === customerData.id
    );
    if (alreadyAdded) {
      toast.warning(`${customerData.title} is already added to the cart.`);
      return;
    }

    setSelectedTickets([...selectedTickets, customerData]);
    toast.success(`${customerData.title} added to the cart successfully!`);
  };
  return (
    <div
      onClick={() => handleCustomerTicket(customerTicket)}
      className="card shadow-sm p-3 space-y-3 cursor-pointer"
    >
      <div className="card-actions justify-between">
        <h2 className="card-title">{customerTicket.title}</h2>
        <div
          className={`badge rounded-xl font-semibold border-none ${
            customerTicket.status === "Open"
              ? "text-green-800 bg-green-100"
              : customerTicket.status === "In Progress"
              ? "text-yellow-600 bg-yellow-100"
              : ""
          }`}
        >
          {/* text-green-800 bg-green-100 */}
          {customerTicket.status}
        </div>
      </div>
      <p className="text-sm font-medium text-gray-500">
        {customerTicket.description}
      </p>
      <div className="flex justify-between">
        <div className="card-actions md:space-x-1">
          <h2 className="text-sm font-medium text-gray-500">
            <span>#</span>
            {customerTicket.id}
          </h2>
          <h2
            className={`text-sm font-medium uppercase ${
              customerTicket.priority === "High"
                ? "text-red-500"
                : customerTicket.priority === "Critical"
                ? "text-red-600"
                : customerTicket.priority === "Medium"
                ? "text-yellow-600"
                : customerTicket.priority === "Low"
                ? "text-green-600"
                : ""
            }`}
          >
            {customerTicket.priority} <span>priority</span>
          </h2>
        </div>
        <div className="card-actions font-semibold md:space-x-1">
          <h2 className="text-sm">{customerTicket.customer}</h2>
          <h2 className="text-gray-500 text-sm">{customerTicket.createdAt}</h2>
        </div>
      </div>
    </div>
  );
};

export default CustomerTicketsCards;
