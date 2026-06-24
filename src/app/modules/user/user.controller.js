const {
  syncUserIntoDB,
  getMeFromDB,
  getAllUsersFromDB,
  getSingleUserFromDB,
  updateUserRoleIntoDB,
  deleteUserFromDB,
} = require("./user.service");

const syncUser = async (req, res) => {
  try {

    console.log(
      "🔥 Sync API Hit"
    );

    console.log(
      req.body
    );

    const result =
      await syncUserIntoDB(
        req.body
      );

    console.log(
      "✅ Sync Result:",
      result
    );

    res.status(200).json({
      success: true,
      message:
        result.synced
          ? "User created and synced"
          : "User already exists",
      synced:
        result.synced,
      data:
        result.user,
    });

  } catch (error) {

    console.log(
      "❌ Sync Error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
};
const getMe = async (
  req,
  res
) => {
  try {

    const {
      authUserId,
    } = req.params;

    const user =
      await getMeFromDB(
        authUserId
      );

    res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }
};
const getAllUsers =
  async (req, res) => {

    const result =
      await userService.getAllUsersFromDB(
        req.query
      );

    res.json({
      success: true,
      data: result,
    });
  };

const getSingleUser =
  async (req, res) => {

    const result =
      await userService.getSingleUserFromDB(
        req.params.id
      );

    res.json({
      success: true,
      data: result,
    });
  };

const updateRole =
  async (req, res) => {

    const result =
      await userService.updateUserRoleIntoDB(
        req.params.id,
        req.body.role
      );

    res.json({
      success: true,
      data: result,
    });
  };

const deleteUser =
  async (req, res) => {

    await userService.deleteUserFromDB(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "User deleted successfully",
    });
  };

module.exports = {
  syncUser,
  getMe,
  getAllUsers,
  getSingleUser,
  updateRole,
  deleteUser,
};