import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { UserAuthContext } from "../../context/AuthContext";

const Navber = () => {
  const { user, logoutUser } = useContext(UserAuthContext);

  const handleLogOut = () => {
    logoutUser()
      .then(() => {
        console.log("logout successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  console.log(user?.providerData[0]?.photoURL);

  const links = (
    <>
      <li>
        {" "}
        <NavLink className={"text-lg "} to={"/"}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink className={"text-lg"} to={"/allProduct"}>
          All Products
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink className={"text-lg"} to={"/myProducts"}>
              My Products
            </NavLink>
          </li>
          <li>
            <NavLink className={"text-lg"} to={"/myBids"}>
              My Bids
            </NavLink>
          </li>
          <li>
            <NavLink className={"text-lg"} to={"/createProduct"}>
              Create Product
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-x-2"
            >
              {links}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">
            <span className="text-black">Smart</span>Deals
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-2">{links}</ul>
        </div>
        <div className="navbar-end px-2">
          {user ? (
            <img
              referrerPolicy="no-referrer"
              className="w-[60px] h-[50px] object-cover rounded-full overflow-hidden"
              src={user?.photoURL || user?.providerData[0]?.photoURL}
              alt={user?.displayName}
            />
          ) : (
            ""
          )}
          {user ? (
            <button
              onClick={handleLogOut}
              className="btn bg-blue-500 px-5 py-2  mx-2 text-lg text-white"
            >
              Logout
            </button>
          ) : (
            <Link to={"/createUser"} className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navber;
