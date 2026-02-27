const Message = require("../model/message.model");
const User = require("../model/user.model");
const cloudinary = require("../config/cloudinary.config");

const getUserForSidebar = async (req, res) => {
  try {
    const loggedUserId = req.user._id;
    const filteredUsers = await User.find({
      _id: { $ne: loggedUserId },
    }).select("-password");

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getMessages = async (req, res) => {
  try {
    const myId = req.user._id;
    const { id: userTochat } = req.params;
    const messages = await Message.find({
      $or: [
        { senderId: myId, recipientId: userTochat },
        {
          senderId: userTochat,
          recipientId: myId,
        },
      ],
    });
    res.json(messages);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { id: recipientId } = req.params;
    if (!recipientId) {
      return res.status(400).json({ message: "Recipient ID is required" });
    }
    const senderId = req.user._id;
    const { text, file } = req.body;
    if (!text && !file) {
      return res.status(400).json({ message: "Text or file is required" });
    }
    const fileUrl = "";
    if (file) {
      const uploadRespone = await cloudinary.uploader.upload(file);
      fileUrl = uploadRespone.secure_url;
    }
    const newMessage = new Message({
      senderId,
      recipientId,
      text,
      file: fileUrl,
    });
    await newMessage.save();
    res
      .status(201)
      .json({ message: "Message sent successfully", message: newMessage });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteMessage = async (req, res) => {};

module.exports = {
  getUserForSidebar,
  getMessages,
  sendMessage,
  deleteMessage,
};
