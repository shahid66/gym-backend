const {
  createTrainerApplicationIntoDB,
   getAllTrainerApplicationsFromDB,
   getTrainerApplicationByIdFromDB,
   approveTrainerApplicationIntoDB,
   getApprovedTrainersFromDB,
   rejectTrainerApplicationIntoDB,
} = require("./trainer.service");

const createTrainerApplication =
  async (req, res) => {
    try {

      const payload = {
        ...req.body,

        userId:
          req.user.id,

        name:
          req.user.name,

        email:
          req.user.email,
      };

      const result =
        await createTrainerApplicationIntoDB(
          payload
        );

      res.status(201).json({
        success: true,
        message:
          "Trainer application submitted successfully",
        data: result,
      });

    } catch (error) {

      res.status(400).json({
        success: false,
        message:
          error.message,
      });

    }
  };
  const getAllTrainerApplications =
  async (req, res) => {
    console.log("getAllTrainerApplications called");
    try {
      const result =
        await getAllTrainerApplicationsFromDB();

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
const getTrainerApplicationById =
  async (req, res) => {
    try {
      const result =
        await getTrainerApplicationByIdFromDB(
          req.params.id
        );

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
  const approveTrainerApplication =
  async (req, res) => {
    try {

      const result =
        await approveTrainerApplicationIntoDB(
          req.params.id
        );

      res.status(200).json({
        success: true,
        message:
          "Trainer Approved Successfully",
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
  const getApprovedTrainers =
  async (req, res) => {
    try {
      const result =
        await getApprovedTrainersFromDB();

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
  const rejectTrainerApplication =
  async (req, res) => {
    try {

      const result =
        await rejectTrainerApplicationIntoDB(
          req.params.id
        );

      res.status(200).json({
        success: true,
        message:
          "Trainer Application Rejected",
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
  createTrainerApplication,
  getAllTrainerApplications,
  getTrainerApplicationById,
  approveTrainerApplication,
  getApprovedTrainers,
   rejectTrainerApplication,
};