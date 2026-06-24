const User = require("./user.model");



const syncUserIntoDB = async (
  payload
) => {

  const existingUser = await User.findOne({
  authUserId: payload.authUserId,
});

if (existingUser) {
  return {
    user: existingUser,
    synced: false,
  };
}

 const user = await User.create({
  authUserId:
    payload.authUserId,

  name: payload.name,

  email: payload.email,

  image: payload.image,

  role:
    payload.role ||
    "member",

  isTrainerApproved:
    false,
});

  return {
    user,
    synced: true,
  };
};



const getMeFromDB = async (
  authUserId
) => {
  const user =
    await User.findOne({
      authUserId,
    });
    console.log("user", authUserId);

  return user;
};

const mongoose = require("mongoose");
const { ObjectId } = require("mongodb");

const getAllUsersFromDB =
  async (query) => {

    const page =
      Number(query.page) || 1;

    const limit =
      Number(query.limit) || 10;

    const skip =
      (page - 1) * limit;

    const db =
      mongoose.connection.db;

    const filter = {};

    if (query.search) {
      filter.$or = [
        {
          name: {
            $regex: query.search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: query.search,
            $options: "i",
          },
        },
      ];
    }

    const users =
      await db
        .collection("user")
        .find(filter)
        .skip(skip)
        .limit(limit)
        .toArray();

    const total =
      await db
        .collection("user")
        .countDocuments(filter);

    return {
      meta: {
        page,
        limit,
        total,
        totalPage:
          Math.ceil(
            total / limit
          ),
      },
      data: users,
    };
  };

const getSingleUserFromDB =
  async (id) => {

    const db =
      mongoose.connection.db;

    return await db
      .collection("user")
      .findOne({
        _id: new ObjectId(id),
      });
  };

const updateUserRoleIntoDB =
  async (
    id,
    role
  ) => {

    const db =
      mongoose.connection.db;

    await db
      .collection("user")
      .updateOne(
        {
          _id:
            new ObjectId(id),
        },
        {
          $set: {
            role,
          },
        }
      );

    return await db
      .collection("user")
      .findOne({
        _id:
          new ObjectId(id),
      });
  };

const deleteUserFromDB =
  async (id) => {

    const db =
      mongoose.connection.db;

    return await db
      .collection("user")
      .deleteOne({
        _id:
          new ObjectId(id),
      });
  };

module.exports = {
  getAllUsersFromDB,
  getSingleUserFromDB,
  updateUserRoleIntoDB,
  deleteUserFromDB,
  syncUserIntoDB,
  getMeFromDB,
};

