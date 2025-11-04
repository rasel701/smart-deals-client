import React from "react";
import { Atom } from "react-loading-indicators";

const Loading = () => {
  return (
    <div className="mx-auto flex justify-center items-center h-screen">
      <Atom color="#3061ec" size="large" text="" textColor="#db1616" />
    </div>
  );
};

export default Loading;
