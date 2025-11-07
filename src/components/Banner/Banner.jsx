import React from "react";
import BannerBg1 from "../../assets/vector1.png";

const Banner = ({ selectedTickets, countResolved }) => {
  //console.log(selectedTickets);

  return (
    <div className="w-full mx-auto grid grid-cols-1 gap-5 xl:gap-2.5 lg:grid-cols-2 justify-items-center mt-10 lg:mt-16 p-5 xl:p-20">
      <div className="flex md:gap-10 shadow-md max-h-64 border-none bg-gradient-to-br from-[#422AD5] to-[#9F62F2] rounded-lg relative">
        <img className="lg:w-64 xl:w-full" src={BannerBg1} alt="" />
        <img
          className="lg:w-64 xl:w-full -rotate-y-180 hidden md:flex"
          src={BannerBg1}
          alt=""
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
          <h3 className="text-3xl text-white">In-Progress</h3>
          <h3 className="text-3xl text-white font-semibold">
            {selectedTickets.length}
          </h3>
        </div>
      </div>
      <div className="flex md:gap-10 shadow-md max-h-64 border-none bg-gradient-to-br from-[#54CF68] to-[#00827A] rounded-lg relative">
        <img
          className="lg:w-64 xl:w-full hidden md:flex"
          src={BannerBg1}
          alt=""
        />
        <img
          className="lg:w-64 xl:w-full -rotate-y-180"
          src={BannerBg1}
          alt=""
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
          <h3 className="text-3xl text-white">Resolved</h3>
          <h3 className="text-3xl text-white font-semibold">
            {countResolved.length}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Banner;
