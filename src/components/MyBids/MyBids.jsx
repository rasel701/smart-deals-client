import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { UserAuthContext } from "../../context/AuthContext";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = useContext(UserAuthContext);
  const { data } = useLoaderData();

  const email = user?.email;

  const [bids, setBids] = useState([]);

  useEffect(() => {
    async function myBidsFun() {
      const myBids = await axios(`http://localhost:3000/bids?email=${email}`);

      setBids(myBids.data);
    }
    myBidsFun();
  }, [email]);

  const handleRemoveBids = async (id) => {
    const result = await axios.delete(`http://localhost:3000/bids/${id}`);
    const filterBids = bids.filter((item) => item._id !== id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });

        setBids(filterBids);
      }
    });
  };

  return (
    <div>
      {bids.length > 0 && (
        <div className="flex flex-col gap-4 my-7 ">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>SL.N</th>
                  <th>Product</th>
                  <th>Seller</th>
                  <th>Bid Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              {bids.map((item, index) => (
                <tbody key={item._id}>
                  <tr>
                    <th>{index + 1}</th>
                    <td>
                      <h2>This is a product-{index + 1}</h2>
                    </td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-12 w-12">
                            <img
                              referrerPolicy="no-policy"
                              src={item?.buyer_image}
                              alt="Avatar Tailwind CSS Component"
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold">{item?.buyer_name}</div>
                          <div className="text-sm opacity-50">
                            {item?.buyer_email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>${item?.bid_price}</td>
                    <td>
                      <button className="btn btn-active btn-error">
                        {item?.status}
                      </button>
                    </td>
                    <th>
                      <button
                        onClick={() => handleRemoveBids(item?._id)}
                        className="btn btn-outline"
                      >
                        Delete Bid
                      </button>
                    </th>
                  </tr>
                </tbody>
              ))}
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBids;
