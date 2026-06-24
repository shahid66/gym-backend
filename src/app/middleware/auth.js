const axios = require("axios");

const verifyAuth = async (
  req,
  res,
  next
) => {
  try {

    console.log(
      "🔥 verifyAuth hit"
    );

    const cookie =
      req.headers.cookie;

    console.log(
      "COOKIE:",
      cookie
    );

    const response =
      await axios.get(
        `${process.env.BETTER_AUTH_URL}/api/auth/get-session`,
        {
          headers: {
            Cookie: cookie,
          },
        }
      );

    console.log(
      "SESSION:",
      response.data
    );

    req.user =
      response.data.user;

    next();

  } catch (error) {

    console.log(
      "VERIFY AUTH ERROR:"
    );

    console.log(
      error.response?.data
    );

    console.log(
      error.message
    );

    return res
      .status(401)
      .json({
        success: false,
        message:
          "Unauthorized",
      });
  }
};

module.exports =
  verifyAuth;