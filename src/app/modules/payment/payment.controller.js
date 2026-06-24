const {
  createPaymentIntent,
} = require("./payment.service");

const createPayment =
  async (req, res) => {
    try {

      const { amount } =
        req.body;

      const result =
        await createPaymentIntent(
          amount
        );

      res.status(200).json({
        success: true,
        clientSecret:
          result.client_secret,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  };

module.exports = {
  createPayment,
};