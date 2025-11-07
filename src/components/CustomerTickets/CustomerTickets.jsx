import React, { Suspense, use } from "react";
import CustomerTicketsCards from "./CustomerTicketsCards/CustomerTicketsCards";
import TaskStatusCarts from "./AddToCart/TaskStatusCarts";
import ResolvedTaskCarts from "./AddToCart/ResolvedTaskCarts";

const CustomerTickets = ({
  customerTicketsPromise,
  selectedTickets,
  setSelectedTickets,
  countResolved,
  handleRemove,
}) => {
  const customerTickets = use(customerTicketsPromise);
  //console.log(customerTickets);

  return (
    <div className="w-full mx-auto grid [grid-template-columns:1fr] lg:[grid-template-columns:3fr_1fr] gap-12 p-5 xl:px-20">
      <div>
        <h2 className="text-2xl font-semibold">Customer Tickets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
          {customerTickets.map((customerTicket) => (
            <CustomerTicketsCards
              key={customerTicket.id}
              customerTicket={customerTicket}
              selectedTickets={selectedTickets}
              setSelectedTickets={setSelectedTickets}
            ></CustomerTicketsCards>
          ))}
        </div>
      </div>
      <div className="flex flex-col space-y-10">
        {/* Task Status Div */}
        <div>
          <h2 className="text-2xl font-semibold">Task Status</h2>
          <div className="mt-5">
            <div>
              <Suspense
                fallback={
                  <div className="text-center">
                    <span className="loading loading-infinity loading-xl"></span>
                  </div>
                }
              >
                <TaskStatusCarts
                  selectedTickets={selectedTickets}
                  handleRemove={handleRemove}
                ></TaskStatusCarts>
              </Suspense>
            </div>
          </div>
        </div>
        {/* Resolve Task Div */}
        <div>
          <h2 className="text-2xl font-semibold">Resolved Status</h2>
          <div className="mt-5">
            <div>
              <Suspense
                fallback={
                  <div className="text-center">
                    <span className="loading loading-infinity loading-xl"></span>
                  </div>
                }
              >
                <ResolvedTaskCarts
                  countResolved={countResolved}
                ></ResolvedTaskCarts>
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTickets;
