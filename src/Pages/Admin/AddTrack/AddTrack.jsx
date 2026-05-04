import React, { useEffect, useState } from "react";
import { Base } from "../../../axios/axios";
import { useNavigate } from "react-router-dom";

import "leaflet/dist/leaflet.css";

const AddTrack = () => {
  const URI3 = `trackingInfo/`;
  const URI4 = "courier/";
  const navigate = useNavigate();

  const [data, setdata] = useState([]);
  const [courier, setCourier] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [goodsDetails, setDetails] = useState("");
  const [weight, setWeight] = useState(0);
  const [address, setAddress] = useState("");
  const [recieverName, setRecieverName] = useState("");
  const [goodsImage, setGoodsImage] = useState(null);
  const [recieverNumber, setRecieverNumber] = useState("");
  const [recieverEmail, setRecieverEmail] = useState("");
  const [trackingStatus, setTrackingStatus] = useState("");
  const [seviceMode, setSeviceMode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState([0, 0]); // START EMPTY

  const [coordsReady, setCoordsReady] = useState(false);

  const AddTracking = async () => {
    setLoading(true);

    const formData = new FormData();
    formData.append("courier", courier);
    formData.append("from", from);
    formData.append("to", to);
    formData.append("goodsDetails", goodsDetails);
    formData.append("file", goodsImage);
    formData.append("address", address);
    formData.append("recieverName", recieverName);
    formData.append("recieverNumber", recieverNumber);
    formData.append("recieverEmail", recieverEmail);
    formData.append("deliveryDate", deliveryDate);
    formData.append("weight", weight);
    formData.append("seviceMode", seviceMode);
    formData.append("trackingStatus", trackingStatus);
    formData.append("latitude", position[0]);
    formData.append("longitude", position[1]);

    try {
      const base = await Base.post(URI3, formData);
      base.data;
      alert("Success");
      navigate("/admin");
      setLoading(false);
    } catch (error) {
      console.error("Error adding tracking:", error);
      setLoading(false);
    } finally {
      alert("Error adding tracking. Please try again.");
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setGoodsImage(file);
  };

  const HandleSubmit = (e) => {
    e.preventDefault();

    AddTracking();
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = await Base.get(URI4);
      setdata(response.data.courier);
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!address) return;

    setCoordsReady(false);

    const fetchCoords = async (address) => {
      const res = await Base.get(
        `location/geocode?q=${encodeURIComponent(address)}`,
      );

      const lat = parseFloat(res.data[0].lat);
      const lng = parseFloat(res.data[0].lon);

      setPosition([lat, lng]);
      setCoordsReady(true);
    };

    fetchCoords(address);
  }, [address]);

  return (
    <div className="absolute text-white w-full transition delay-700 duration-300 ease-in-out bg-[rgba(0,0,0,0.5)] p-10 flex justify-center items-center">
      <form
        className="bg-white p-5 text-black"
        onSubmit={HandleSubmit}
        name="goodsImage"
        encType="multipart/form-data"
      >
        <h2 className="text-xl">Add Tracking Details</h2>

        <div className="my-5 ">
          <label>Courier</label>
          <select
            className="w-full p-3 border border-blue-200"
            onChange={(e) => setCourier(e.target.value)}
            value={courier}
          >
            <option value="">Choose</option>
            {data.map((data) => (
              <option key={data._id} value={data._id}>
                {data.firstName}
              </option>
            ))}
          </select>
        </div>

        <div className="my-5 ">
          <label>Details</label>
          <input
            type="text"
            value={goodsDetails}
            onChange={(e) => setDetails(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter address"
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Weight</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>From</label>
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>To</label>
          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Delivery date</label>
          <input
            type="date"
            value={deliveryDate}
            onChange={(e) => setDeliveryDate(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Reciever Name</label>
          <input
            value={recieverName}
            type="text"
            onChange={(e) => setRecieverName(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Reciever Number</label>
          <input
            type="number"
            value={recieverNumber}
            onChange={(e) => setRecieverNumber(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Reciever Email</label>
          <input
            type="email"
            value={recieverEmail}
            onChange={(e) => setRecieverEmail(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Tracking Status</label>
          <select
            value={trackingStatus}
            className="w-full p-3 border border-blue-200"
            onChange={(e) => setTrackingStatus(e.target.value)}
          >
            <option value="">Choose</option>
            <option value="HOLD">HOLD</option>
            <option value="PENDING">PENDING</option>
            <option value="IN-TRANSIT">IN TRANSIT</option>
            <option value="DELIVERED">DELIVERED</option>
          </select>
        </div>

        <div className="my-5">
          <label>Service Mode</label>
          <select
            value={seviceMode}
            className="w-full p-3 border border-blue-200"
            onChange={(e) => setSeviceMode(e.target.value)}
          >
            <option value="">Choose</option>
            <option value="AIR">AIR</option>
            <option value="SHIP">SHIP</option>
            <option value="LAND">LAND</option>
          </select>
        </div>

        <div className="w-full md:w-1/3 px-3 mb-6 md:mb-0">
          <label>Goods/ Package</label>
          <input
            type="file"
            name="file"
            accept="image/*"
            className="w-full p-3 border border-blue-200"
            onChange={handleFileChange}
          />
        </div>

        <br />

        {loading ? (
          <input
            type="submit"
            className="bg-blue-400 text-white px-5 py-3 cursor-pointer"
            value="Loading..."
            disabled
          />
        ) : (
          <input
            type="submit"
            className="bg-blue-400 text-white px-5 py-3 cursor-pointer"
            value="submit"
          />
        )}
      </form>
    </div>
  );
};

export default AddTrack;
