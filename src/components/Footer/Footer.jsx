import React from "react";
import tw from '../../assets/Group.png'
import lnd from '../../assets/fi_145807.png'
import FB from '../../assets/Group (1).png'
import ML from '../../assets/fi_6244710.png'

const Footer = () => {
  return (
    <footer className="w-full mx-auto bg-neutral text-neutral-content mt-20 p-5 xl:p-10">
      <div className="w-full grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 xl:justify-items-center gap-20">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">CS — Ticket System</h2>
          <p className="text-sm font-medium text-gray-500">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Company</h2>
          <ul className="text-md font-medium text-gray-500 space-y-1.5">
            <li>About Us</li>
            <li>Our Mission</li>
            <li>Contact Saled</li>
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Services</h2>
          <ul className="text-md font-medium text-gray-500 space-y-1.5">
            <li>Products & Services</li>
            <li>Customer Stories</li>
            <li>Download Apps</li>
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Information</h2>
          <ul className="text-md font-medium text-gray-500 space-y-1.5">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Join Us</li>
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Company</h2>
          <ul className="text-md font-medium text-gray-500 space-y-1.5">
            <li className="flex justify-center items-center gap-1">
              <img className="w-5 h-5" src={tw} alt="" />
              @CS — Ticket System</li>
            <li className="flex justify-center items-center gap-1">
               <img className="w-5 h-5" src={lnd} alt="" />
              @CS — Ticket System</li>
            <li className="flex justify-center items-center gap-1">
               <img className="w-5 h-5" src={FB} alt="" />
              @CS — Ticket System</li>
            <li className="flex justify-center items-center gap-9">
               <img className="w-5 h-5" src={ML} alt="" />
              support@cst.com</li>
          </ul>
        </div>
      </div>
      <div className="space-y-3 text-center text-md mt-10">
        <p>© 2025 CS — Ticket System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
