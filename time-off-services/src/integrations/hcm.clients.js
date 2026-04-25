const axios = require("axios");

const HCM_BASE_URL = process.env.HCM_URL;

exports.getBalance = async (employeeId, locationId) => {
  const res = await axios.get(`${HCM_BASE_URL}/balance`, {
    params: { employeeId, locationId },
  });

  return res.data;
};

exports.deductBalance = async (employeeId, locationId, days) => {
  const res = await axios.post(`${HCM_BASE_URL}/deduct`, {
    employeeId,
    locationId,
    days,
  });

  return res.data;
};

exports.getAllBalances = async () => {
    const res = await axios.get(`${HCM_BASE_URL}/balances`);
    const data = res.data.data
    console.log(data)
    return data;
  };