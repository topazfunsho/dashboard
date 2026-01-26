import React from "react";
import Avatar from "./Avatar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
function Profile({ onClose }) {
  const navigate = useNavigate();

  const handleSaveChanges = (e) => {
    e.preventDefault();
  };

  const handleLogOut = () => {
    navigate("/login");
  };

  return (
    <div className="absolute top-0 right-0 bg-gray-950/50 w-full h-screen">
      <div className="absolute right-0 w-100 p-5 bg-white h-screen flex justify-center">
        <div>
          <form onSubmit={handleSaveChanges}>
            <div className="self-center justify-center flex mb-5">
              <Avatar className="w-20 h-20 text-2xl" />
              <FontAwesomeIcon
                icon={faPenToSquare}
                className="cursor-pointer text-sm mt-15 ml-[-15px]"
              />
            </div>
            <div className="border-b border-gray-200 w-full mb-5">
              <input
                disabled
                className="outline-none px-2 w-60 rounded-lg mr-2"
                type="text"
                placeholder="John doe"
              />
              <FontAwesomeIcon
                icon={faPenToSquare}
                className="cursor-pointer text-emerald-600 text-lg "
              />
            </div>

            <div className="border-b border-gray-200 w-full mb-5">
              <input
                disabled
                className="outline-none px-2 w-60 rounded-lg mr-2"
                type="text"
                placeholder="Funshito123"
              />
              <FontAwesomeIcon
                icon={faPenToSquare}
                className="cursor-pointer text-emerald-600 text-lg"
              />
            </div>

            <div className="border-b border-gray-200 w-full mb-5">
              <input
                disabled
                className="outline-none px-2 w-60 rounded-lg mr-2"
                type="email"
                placeholder="John tuninissi@gmail.com"
              />
              <FontAwesomeIcon
                icon={faPenToSquare}
                className="cursor-pointer text-emerald-600 text-lg"
              />
            </div>

            <div className="border-b border-gray-200 w-full mb-5">
              <input
                disabled
                className="outline-none px-2 w-60 rounded-lg mr-2"
                type="password"
                placeholder="tuniss123"
              />
              <FontAwesomeIcon
                icon={faPenToSquare}
                className="cursor-pointer text-emerald-600 text-lg"
              />
            </div>
          </form>
          <button
            onClick={onClose}
            className="w-full cursor-pointer rounded-lg hover:outline outline-emerald-600 "
          >
            close
          </button>

          <button
            onClick={handleLogOut}
            className="flex items-center absolute bottom-10 cursor-pointer"
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="text-emerald-600 text-lg mr-2"
            />
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
