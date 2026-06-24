const Class = require("./class.model");

const createClassIntoDB =
  async (payload, user) => {

    // Trainer approval check

    if (
      user.role === "trainer" &&
      !user.isTrainerApproved
    ) {
      throw new Error(
        "Trainer approval required"
      );
    }

    const classData = {
      ...payload,

      trainerId: user.id,

      trainerName: user.name,
    };

    return await Class.create(
      classData
    );
  };


const updateClassIntoDB =
  async (
    id,
    payload,
    user
  ) => {

    const classData =
      await Class.findById(id);

    if (!classData) {
      throw new Error(
        "Class not found"
      );
    }

    // Trainer can update only own class

    if (
      user.role === "trainer" &&
      classData.trainerId !==
        user.id
    ) {
      throw new Error(
        "You can update only your own classes"
      );
    }

    return await Class.findByIdAndUpdate(
      id,
      payload,
      {
        new: true,
      }
    );
  };

const getAllClassesFromDB =
  async (query) => {

    const page =
      Number(query.page) || 1;

    const limit =
      Number(query.limit) || 10;

    const skip =
      (page - 1) * limit;

    const filter = {};

    // Search

    if (query.search) {
      filter.$or = [
  {
    className: {
      $regex: query.search,
      $options: "i",
    },
  },
  {
    category: {
      $regex: query.search,
      $options: "i",
    },
  },
  {
    trainerName: {
      $regex: query.search,
      $options: "i",
    },
  },
];
    }

    // Category

    if (query.category) {
      filter.category =
        query.category;
    }

    // Difficulty

    if (
      query.difficultyLevel
    ) {
      filter.difficultyLevel =
        query.difficultyLevel;
    }

    let sort = {
      createdAt: -1,
    };

    if (
      query.sort === "price_asc"
    ) {
      sort = {
        price: 1,
      };
    }

    if (
      query.sort ===
      "price_desc"
    ) {
      sort = {
        price: -1,
      };
    }

    const classes =
      await Class.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit);

    const total =
      await Class.countDocuments(
        filter
      );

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

      data: classes,
    };
  };

const getSingleClassFromDB =
  async (id) => {
    return await Class.findById(id);
  };



const deleteClassFromDB =
  async (id) => {
    return await Class.findByIdAndDelete(
      id
    );
  };

module.exports = {
  createClassIntoDB,
  getAllClassesFromDB,
  getSingleClassFromDB,
  updateClassIntoDB,
  deleteClassFromDB,
};