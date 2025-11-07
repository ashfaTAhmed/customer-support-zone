import React from "react";
import { toast } from "react-toastify";

const TaskStatusCart = ({ selectedTicket, handleRemove }) => {
  //console.log(selectedTicket);
  const removeTaskItem = () => {
    handleRemove(selectedTicket);
    toast.success(`${selectedTicket.title} has been resolved successfully!`);
  };

  return (
    <div className="list rounded-md shadow-sm">
      <div className="flex flex-col justify-between p-4 shadow-md space-y-2.5">
        <h2 className="font-medium text-xl">{selectedTicket.title}</h2>
        <button
          onClick={removeTaskItem}
          className="btn border-none bg-green-600 text-white w-full"
        >
          Complete
        </button>
      </div>
    </div>
  );
};

export default TaskStatusCart;
