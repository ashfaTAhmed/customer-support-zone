import React from "react";

const ResolvedTaskCart = ({ resolvedItem }) => {
  return (
    <div className="list rounded-md shadow-sm">
      <div className="flex flex-col justify-between p-4 shadow-md space-y-2.5">
        <h2 className="font-medium text-xl">{resolvedItem.title}</h2>
        <button className="btn border-none bg-gray-400 text-white w-full pointer-events-none">
          Completed
        </button>
      </div>
    </div>
  );
};

export default ResolvedTaskCart;
