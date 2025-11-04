import React from "react";
import { Outlet, useNavigation } from "react-router";
import Navber from "./components/Navber/Navber";
import Loading from "./components/Loading/Loading";

const App = () => {
  const navigation = useNavigation();
  console.log(navigation);
  return (
    <div>
      <Navber />
      <main>{navigation.state === "loading" ? <Loading /> : <Outlet />}</main>
    </div>
  );
};

export default App;
