import React from "react";
import TaskStatusCart from "./TaskStatusCart/TaskStatusCart";

const TaskStatusCarts = ({ selectedTickets, handleRemove }) => {
  return (
    <div className="card grid grid-rows-1 space-y-4">
      {selectedTickets.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No tasks added to the task status yet.
        </p>
      ) : (
        selectedTickets.map((selectedTicket) => (
          <TaskStatusCart
            key={selectedTicket.id}
            selectedTicket={selectedTicket}
            handleRemove={handleRemove}
          ></TaskStatusCart>
        ))
      )}
      {/* {selectedTickets.map((selectedTicket) => (
        <TaskStatusCart
          key={selectedTicket.id}
          selectedTicket={selectedTicket}
          handleRemove={handleRemove}
        ></TaskStatusCart>
      ))} */}
    </div>
  );
};

export default TaskStatusCarts;
