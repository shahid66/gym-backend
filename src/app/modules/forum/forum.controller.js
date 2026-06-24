const forumService =
  require("./forum.service");

const createForum =
  async (req, res) => {
    try {

      const payload = {
        ...req.body,

        authorId:
          req.user.id,

        authorName:
          req.user.name,

        authorRole:
          req.user.role,
      };

      const result =
        await forumService.createForumIntoDB(
          payload
        );

      res.status(201).json({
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

const getAllForums =
  async (req, res) => {
    const result =
      await forumService.getAllForumsFromDB();

    res.json({
      success: true,
      data: result,
    });
  };

const getForumById =
  async (req, res) => {
    const result =
      await forumService.getForumByIdFromDB(
        req.params.id
      );

    res.json({
      success: true,
      data: result,
    });
  };

const deleteForum =
  async (req, res) => {
    await forumService.deleteForumFromDB(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Forum deleted",
    });
  };

const voteForum =
  async (req, res) => {
    try {

      const result =
        await forumService.voteForumIntoDB(
          req.params.id,
          req.user.id,
          req.body.voteType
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

const addComment =
  async (req, res) => {
        const payload = {
      userId:
        req.user.id,

      userName:
        req.user.name,

      comment:
        req.body.comment,
    };
 const result =
      await forumService.addCommentIntoDB(
        req.params.id,
        payload
      );

    res.json({
      success: true,
      data: result,
    });
  };

module.exports = {
  createForum,
  getAllForums,
  getForumById,
  deleteForum,
  voteForum,
  addComment,
};