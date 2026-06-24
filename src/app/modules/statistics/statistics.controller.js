const {
  getDashboardStatistics,
} = require(
  "./statistics.service"
);

const getStatistics =
  async (req, res) => {
    try {

      const result =
        await getDashboardStatistics();

      res.status(200).json({
        success: true,
        data: result,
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
  getStatistics,
};