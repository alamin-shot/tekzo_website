import React from "react";

const Text = ({ children }) => {
  return (
    <div>
      <h2 className="w-fit text-lg lg:text-sm xl:text-lg  2xl:text-xl font-semibold capitalize text-gray-900">
        {children}
      </h2>
    </div>
  );
};

export default Text;
