import React from "react";
import ResolvedTaskCart from "./ResolvedTaskCart/ResolvedTaskCart";

const ResolvedTaskCarts = ({ countResolved }) => {
  return (
    <div className="card grid grid-rows-1 space-y-4">
      {countResolved.length === 0 ? (
        <p className="text-gray-500 text-sm">No resolved tasks yet.</p>
      ) : (
        countResolved.map((resolvedItem) => (
          <ResolvedTaskCart
            key={resolvedItem.id}
            resolvedItem={resolvedItem}
          ></ResolvedTaskCart>
        ))
      )}
      {/* {countResolved.map((resolvedItem) => (
        <ResolvedTaskCart
          key={resolvedItem.id}
          resolvedItem={resolvedItem}
        ></ResolvedTaskCart>
      ))} */}
    </div>
  );
};

export default ResolvedTaskCarts;
