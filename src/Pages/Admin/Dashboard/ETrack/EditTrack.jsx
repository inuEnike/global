import React, { useEffect, useState } from "react";
import { Base } from "../../../../axios/axios";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditTrack = () => {
  const { id } = useParams();
  const URI = `trackingInfo/${id}`;
  const URI2 = "courier/";
  const URI3 = `login/${id}`;

  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [courier, setCourier] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [goodsDetails, setDetails] = useState("");
  const [weight, setWeight] = useState("");
  const [address, setAddress] = useState("");
  const [goodsImage, setGoodsImage] = useState(null);
  const [recieverName, setRecieverName] = useState("");
  const [recieverNumber, setRecieverNumber] = useState("");
  const [recieverEmail, setRecieverEmail] = useState("");
  const [trackingStatus, setTrackingStatus] = useState("");
  const [seviceMode, setSeviceMode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [loading, setLoading] = useState(false);

  const [position, setPosition] = useState([0, 0]);

  /* -------------------- FETCH COURIERS -------------------- */
  useEffect(() => {
    const fetchCouriers = async () => {
      const res = await Base.get(URI2);
      setData(res.data.courier);
    };
    fetchCouriers();
  }, []);

  /* -------------------- FETCH TRACK INFO -------------------- */
  useEffect(() => {
    const fetchTrackInfo = async () => {
      const res = await Base.get(URI3);
      const info = res.data.info;

      setCourier(info.courier);
      setFrom(info.from);
      setTo(info.to);
      setAddress(info.address);
      setWeight(info.weight);
      setDetails(info.goodsDetails);
      setGoodsImage(info.goodsImage);
      setRecieverName(info.recieverName);
      setRecieverNumber(info.recieverNumber);
      setRecieverEmail(info.recieverEmail);
      setTrackingStatus(info.trackingStatus);
      setSeviceMode(info.seviceMode);

      if (info.deliveryDate) {
        setDeliveryDate(new Date(info.deliveryDate).toISOString().slice(0, 10));
      }

      if (info.location?.coordinates) {
        setPosition([
          info.location.coordinates[0],
          info.location.coordinates[1],
        ]);
      }
    };

    fetchTrackInfo();
  }, []);

  /* -------------------- GEOCODE ADDRESS -------------------- */
  useEffect(() => {
    if (!address) return;

    const fetchCoords = async () => {
      try {
        const res = await Base.get(
          `location/geocode?q=${encodeURIComponent(address)}`,
        );

        const lat = parseFloat(res.data[0].lat);
        const lng = parseFloat(res.data[0].lon);
        setPosition([lat, lng]);
      } catch (err) {
        console.error("Geocode error:", err);
      }
    };

    fetchCoords();
  }, [address]);

  /* -------------------- FILE HANDLER -------------------- */
  const handleFileChange = (e) => {
    setGoodsImage(e.target.files[0]);
  };

  /* -------------------- UPDATE TRACK -------------------- */
  const updateTrackInfo = async (lat, lng) => {
    const formData = new FormData();

    formData.append("courier", courier);
    formData.append("from", from);
    formData.append("to", to);
    formData.append("goodsDetails", goodsDetails);
    formData.append("address", address);
    formData.append("weight", weight);
    formData.append("deliveryDate", deliveryDate);

    formData.append("recieverName", recieverName);
    formData.append("recieverNumber", recieverNumber);
    formData.append("recieverEmail", recieverEmail);
    formData.append("trackingStatus", trackingStatus);
    formData.append("seviceMode", seviceMode);
    formData.append("file", goodsImage);
    formData.append("latitude", lat);
    formData.append("longitude", lng);

    return await Base.patch(URI, formData);
  };

  /* -------------------- SUBMIT -------------------- */
  const HandleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const [lat, lng] = position;
      await updateTrackInfo(lat, lng);

      toast.success("Tracking updated successfully!");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- JSX -------------------- */
  return (
    <div className="flex justify-center items-center flex-col shadow-lg w-[90%] md:w-[50%] m-auto">
      <div className="mt-5">
        <ToastContainer />
        <h2 className="font-bold text-2xl text-blue-600">
          Edit Tracking Details
        </h2>
      </div>

      <form
        className="w-[80%]"
        onSubmit={HandleSubmit}
        name="Image"
        encType="multipart/form-data"
      >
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
            type="text"
            value={recieverName}
            onChange={(e) => setRecieverName(e.target.value)}
            className="w-full p-3 border border-blue-200"
          />
        </div>

        <div className="my-5">
          <label>Reciever Number</label>
          <input
            type="text"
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
          <input type="file" name="file" onChange={handleFileChange} />
          <img src={goodsImage} alt="Previous Image" />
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

export default EditTrack;
