// import axios from "axios";

// export const fetchDashboard = async () => {
//   const res = await axios.get("http://localhost:5000/api/dashboard");
//   return res.data;
// };


import axios from "axios";

export const fetchData = async (url) => {
  const res = await axios.get(url);
  return res.data;
};