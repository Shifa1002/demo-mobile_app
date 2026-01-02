const BASE_URL = "https://abinbk.compliancecart.com/api/abha/login";

/* -------------------- REQUEST OTP -------------------- */
export const requestOtp = async (mobileNumber) => {
  try {
    const response = await fetch(`${BASE_URL}/request/otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        scope: [
          "abha-address-login",
          "mobile-verify",
        ],
        loginId: mobileNumber,
        loginHint: "mobile-number",
        otpSystem: "abdm",
      }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

/* -------------------- VERIFY OTP -------------------- */
export const verifyOtp = async (txnId, otp) => {
  try {
    const response = await fetch(`${BASE_URL}/verify/otp`, {
      method: "POST", 
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        scope: [
          "abha-address-login",
          "mobile-verify",
        ],
        txnId: txnId,
        otpValue: otp,
      }),
    });


    const data = await response.json();
    console.log("OTP Verified -----------",data)
    console.log("OTP Verified typeof-----------",typeof(data))
    return data;
  } catch (error) {
    throw error;
  }
};

/* -------------------- VERIFY USER (MULTI USER SUPPORT) -------------------- */
export const verifyUser = async (txnId, abhaAddress) => {
  try {
    const response = await fetch(`${BASE_URL}/verify/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        txnId: txnId,
        abhaAddress: abhaAddress,
      }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};
