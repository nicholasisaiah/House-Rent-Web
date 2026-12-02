import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../../../App";
import { API_BASE_URL } from "../../../config/api";
import PropTypes from "prop-types";
import AllPropertiesCards from "../AllPropertiesCards";
import AllProperty from "./AllProperties";

const CustomTabPanel = ({ children, value, index }) => {
  return (
    <div role="tabpanel" hidden={value !== index} className="w-full mt-6">
      {value === index && <div>{children}</div>}
    </div>
  );
};

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

const RenterHome = () => {
  const user = useContext(UserContext);
  const navigate = useNavigate();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!user || !user.userData) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user || !user.userData) return null;

  const handleLogOut = async () => {
    try {
      await axios.post(`${API_BASE_URL}/api/user/logout`, {}, { withCredentials: true });
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    user.setUserData(null);
    user.setUserLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-black">
      {/* Navbar */}
      <nav className="bg-black/30 backdrop-blur-lg shadow-md px-6 py-4 flex items-center justify-between">
        <h2 className="text-3xl font-extrabold text-indigo-400 tracking-wide">RentEase</h2>
        <div className="flex items-center gap-6">
          <h5 className="font-medium text-gray-200">
            Hi, {user.userData.name}
          </h5>
          <button
            onClick={handleLogOut}
            className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Log Out
          </button>
        </div>
      </nav>

      {/* Tabs */}
      <div className="w-full max-w-5xl mx-auto mt-10 bg-gray-900/80 border border-gray-700 shadow-xl rounded-xl p-6 backdrop-blur-md">
        <div className="flex border-b border-gray-700">
          <button
            className={`px-6 py-2 text-sm font-medium transition-colors ${value === 0
              ? "text-indigo-400 border-b-2 border-indigo-400"
              : "text-gray-400 hover:text-indigo-300"
              }`}
            onClick={() => setValue(0)}
          >
            All Properties
          </button>
          <button
            className={`px-6 py-2 text-sm font-medium transition-colors ${value === 1
              ? "text-indigo-400 border-b-2 border-indigo-400"
              : "text-gray-400 hover:text-indigo-300"
              }`}
            onClick={() => setValue(1)}
          >
            Booking History
          </button>
        </div>

        {/* Tab Panels */}
        <CustomTabPanel value={value} index={0}>
          <div className="mt-6">
            <AllPropertiesCards loggedIn={user.userLoggedIn} />
          </div>
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
          <div className="mt-6">
            <AllProperty />
          </div>
        </CustomTabPanel>
      </div>
    </div>
  );
};

export default RenterHome;
