const express = require("express");
const axios = require("axios");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

// === Replace these with your MoMo credentials ===
const SUBSCRIPTION_KEY = "YOUR_SUBSCRIPTION_KEY";
const API_USER = "YOUR_API_USER";
const API_KEY = "YOUR_API_KEY";
const TARGET_ENV = "sandbox"; // change to 'production' when live
const COLLECTION_URL = `https://sandbox.momodeveloper.mtn.com/collection/v1_0/requesttopay`;

let accessToken = "";

// === 1. Get access token ===
async function getAccessToken() {
  try {
    const response = await axios.post(
      "https://sandbox.momodeveloper.mtn.com/collection/token/",
      {},
      { headers: { "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY } }
    );
    accessToken = response.data.access_token;
    console.log("Access token generated");
  } catch (err) {
    console.error("Error getting access token:", err.message);
  }
}

// Get access token at server start
getAccessToken();

// === 2. Endpoint to request payment ===
app.post("/pay", async (req, res) => {
  const { amount, phoneNumber } = req.body;
  const referenceId = uuidv4(); // unique ID for each payment

  const paymentData = {
    amount: amount,
    currency: "RWF",
    externalId: referenceId,
    payer: { partyIdType: "MSISDN", partyId: phoneNumber },
    payerMessage: "Payment for exam",
    payeeNote: "Exam access",
  };

  try {
    const response = await axios.post(COLLECTION_URL, paymentData, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "X-Reference-Id": referenceId,
        "X-Target-Environment": TARGET_ENV,
        "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
        "Content-Type": "application/json",
      },
    });

    res.json({ success: true, referenceId });
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// === 3. Optional: check payment status ===
app.get("/status/:referenceId", async (req, res) => {
  const referenceId = req.params.referenceId;
  try {
    const response = await axios.get(`${COLLECTION_URL}/${referenceId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
      },
    });
    res.json(response.data);
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`MoMo backend running on http://localhost:${PORT}`);
});
