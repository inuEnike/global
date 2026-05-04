import React, { useContext } from "react";
import "../App.css";

const Header = (props) => {
  return (
    <div className="grid md:grid-cols-2 gap-2 justify-items-center justify-center md:msx-10 text-center md:text-left md:h-[50vh] items-center my-10  px-5 md:px-10 ">
      <div className=" md:mxw-5 w-full m-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#00d38c]">
          {props.title}
        </h2>
        <p className="py-5 md:text-md text-sm">{props.text}</p>
      </div>
      <div className="w-full">{props.form}</div>
    </div>
  );
};

export default Header;
