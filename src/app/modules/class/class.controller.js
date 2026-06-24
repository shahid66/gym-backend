const {
  createClassIntoDB,
  getAllClassesFromDB,
  getSingleClassFromDB,
  updateClassIntoDB,
  deleteClassFromDB,
} = require("./class.service");

const createClass =
  async (req, res) => {
    try {

         console.log(
  "REQ USER:",
  req.user
);
          console.log(
      "BODY:",
      req.body
    );
 

      const payload = {
        ...req.body,

        trainerId:
          req.user.id,

        trainerName:
          req.user.name,
      };
      if (
  req.user.role ===
    "trainer" &&
  !req.user.isTrainerApproved
) {
  return res.status(403).json({
    success: false,
    message:
      "Trainer approval required",
  });
}

      const result =
        await createClassIntoDB(
          payload, req.user
        );

      res.status(201).json({
        success: true,
        data: result,
      });

    } catch (error) {
console.log(error);
      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  };

const getAllClasses =
  async (req, res) => {
    try {

      const result =
        await getAllClassesFromDB(
          req.query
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

const getSingleClass =
  async (req, res) => {
    try {
      const result =
        await getSingleClassFromDB(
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

const updateClass =
  async (req, res) => {
    try {
      console.log(
  "REQ USER:",
  req.user
);

      const result =
        await updateClassIntoDB(
          req.params.id,
          req.body,
          req.user
        );

      res.status(200).json({
        success: true,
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

const deleteClass =
  async (req, res) => {
    try {
      await deleteClassFromDB(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Class deleted successfully",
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
  createClass,
  getAllClasses,
  getSingleClass,
  updateClass,
  deleteClass,
};