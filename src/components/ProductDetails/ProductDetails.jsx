import React, { useContext, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import { UserAuthContext } from "../../context/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";
import bgImage from "../../assets/bg-image.jsx.jpg";

const ProductDetails = () => {
  const [bids, setBids] = useState([]);
  const { data } = useLoaderData();
  const { _id } = data;

  const modalRef = useRef(null);
  console.log(data);

  const { user } = useContext(UserAuthContext);

  const handleModleShow = () => {
    modalRef.current.showModal();
  };

  const handleCreateBids = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const price = e.target.price.value;
    console.log({ name, email, photo, price });

    const newBids = {
      product: _id,
      buyer_image: photo,
      buyer_name: name,
      buyer_email: email,
      bid_price: price,
      status: "pending",
    };
    const result = await axios.post("http://localhost:3000/bids", newBids);
    if (result.data) {
      console.log(result.data);
      setBids((prev) => [
        ...prev,
        { _id: result.data?.insertedId, ...newBids },
      ]);
      e.target.reset();
      modalRef.current.close();
      Swal.fire({
        title: "Your bid has been placed. Waiting for seller’s approval.",
        width: 600,
        padding: "3em",
        color: "#716add",
        background: `url(${bgImage})`,

        backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `,
      });
    }
  };

  useEffect(() => {
    async function productBids() {
      const bidsData = await axios(
        `http://localhost:3000/products/bids/${_id}`
      );
      setBids(bidsData.data);
    }

    productBids();
  }, []);

  console.log(bids);

  return (
    <div>
      {/* products */}

      <div>
        <div></div>
        <div>
          <button onClick={handleModleShow} className="btn btn-primary">
            I Want Buy This Product
          </button>

          <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
              <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <form
                  onSubmit={handleCreateBids}
                  className="bg-white shadow-lg rounded-2xl p-8 w-full "
                >
                  <h2 className="text-2xl font-semibold text-center text-gray-900 mb-6">
                    Give Seller Your Offered Price
                  </h2>

                  {/* Buyer Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Buyer Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.displayName}
                        name="name"
                        placeholder="Your name"
                        className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Buyer Email
                      </label>
                      <input
                        type="email"
                        defaultValue={user?.email}
                        name="email"
                        placeholder="Your Email"
                        className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>

                  {/* Buyer Image URL */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                      Buyer Image URL
                    </label>
                    <input
                      type="text"
                      defaultValue={user?.photoURL}
                      name="photo"
                      placeholder="https://...your_img_url"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                      Place your Price
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 120000"
                      name="price"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  {/* Contact Info */}

                  {/* Buttons */}
                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      className="px-4 py-2 rounded-lg border border-purple-500 text-purple-500 hover:bg-purple-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
                    >
                      Submit Bid
                    </button>
                  </div>
                </form>
              </div>
              <div className="modal-action">
                <form method="dialog">
                  <button className="btn">Close</button>
                </form>
              </div>
            </div>
          </dialog>
        </div>
      </div>

      {/* bids */}

      <div>
        {bids && (
          <div className="flex flex-col gap-4 my-7 ">
            <div className="overflow-x-auto">
              <table className="table">
                {/* head */}
                <thead>
                  <tr>
                    <th>SL.N</th>
                    <th>Product</th>
                    <th>Seller</th>
                    <th>Bid Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                {bids.map((item, index) => (
                  <tbody>
                    {/* row 1 */}
                    <tr>
                      <th>{index + 1}</th>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="avatar">
                            <div className="mask mask-squircle h-12 w-12">
                              <img
                                src={data?.image}
                                alt="Avatar Tailwind CSS Component"
                              />
                            </div>
                          </div>
                          <div>
                            <div className="font-bold">{data?.title}</div>
                            <div className="text-sm opacity-50">
                              ${data?.price_max}
                            </div>
                          </div>
                        </div>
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
                      <th>
                        <button className="btn btn-ghost btn-xs">
                          details
                        </button>
                      </th>
                    </tr>
                  </tbody>
                ))}
                {/* foot */}
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
