const TrainerApplication = require("./trainer.model");
const { MongoClient } =
  require("mongodb");

const client =
  new MongoClient(
    process.env.DATABASE_URL
  );
const createTrainerApplicationIntoDB =
  async (payload) => {
    const existingApplication =
      await TrainerApplication.findOne({
        userId: payload.userId,
        status: "pending",
      });

    if (existingApplication) {
      throw new Error(
        "You already have a pending application"
      );
    }

    const application =
      await TrainerApplication.create(
        payload
      );

    return application;
  };
  const getAllTrainerApplicationsFromDB =
  async () => {
    const applications =
      await TrainerApplication.find()
        .sort({
          createdAt: -1,
        });

    return applications;
  };
  const getTrainerApplicationByIdFromDB =
  async (id) => {
    const application =
      await TrainerApplication.findById(
        id
      );

    return application;
  };
  const approveTrainerApplicationIntoDB =
  async (id) => {

    const application =
      await TrainerApplication.findById(
        id
      );

    if (!application) {
      throw new Error(
        "Application not found"
      );
    }

    application.status =
      "approved";

    await application.save();

    await client.connect();

    const db =
      client.db("fitnova");

    await db
      .collection("user")
      .updateOne(
        {
          email:
            application.email,
        },
        {
          $set: {
            role: "trainer",
            isTrainerApproved:
              true,
          },
        }
      );

    return application;
  };
  const getApprovedTrainersFromDB =
  async () => {
    const trainers =
      await TrainerApplication.find({
        status: "approved",
      }).sort({
        createdAt: -1,
      });

    return trainers;
  };
  const rejectTrainerApplicationIntoDB =
  async (id) => {

    const application =
      await TrainerApplication.findById(
        id
      );

    if (!application) {
      throw new Error(
        "Application not found"
      );
    }

    application.status =
      "rejected";

    await application.save();

    return application;
  };

module.exports = {
  createTrainerApplicationIntoDB,
   getAllTrainerApplicationsFromDB,
   getTrainerApplicationByIdFromDB,
    approveTrainerApplicationIntoDB,
    getApprovedTrainersFromDB,
    rejectTrainerApplicationIntoDB,
};