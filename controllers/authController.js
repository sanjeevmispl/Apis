const User = require('../models/userModel')
const addChallenge = require('../models/addChallenge')
const jwt = require('jsonwebtoken')
const bcrypt = require("bcrypt");
const { body, validationResult } = require("express-validator");


const signup = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  // If valid → process data
  res.status(201).json({
    message: "User registered successfully",
    data: req.body
  });
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    // 2. compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // 3. generate JWT
    const token = jwt.sign({ id: user._id }, "mySecretKey", {
      expiresIn: "1h",
    });

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const register = async (req, res) => {
  try {

    body("email")
      .notEmpty().withMessage("Email is required")

    console.log("📩 Request Body:", req.body);
    const { username, email, password } = req.body;
    console.log("username", username);
    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const user = new User(req.body)
    console.log("userData", user);
    await user.save()
    res.status(201).json({ message: "User Registerd", user })
  }
  catch (err) {
    console.error(" Register Error:", err);

    res.status(400).json({ error: err })
  }
};

const profile = async (req, res) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  // Support both "Bearer <token>" and just "<token>"
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  try {
    const decoded = jwt.verify(token, "mySecretKey"); // secret must match login
    const user = await User.findById(decoded.id).select("username email");
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    console.error("JWT Error:", err.message);
    res.status(401).json({ error: "Invalid token" });
  }
};

const getAllUser = async (req, res) => {

  try {
    const user = await User.find({ online_status: true }, "-password")
    res.status(200).json({ message: "User found", user })
  }
  catch (err) {
    res.status(500).json({ error: err })
  }
}

const updateProfile = async (req, res) => {
  try {
    const user = req.user; // comes from middleware
    console.log("Current user:", user);

    if (req.body.username) user.username = req.body.username;
    if (req.body.email) user.email = req.body.email;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        username: user.username, // corrected
        email: user.email,
        online_status: user.online_status,
      },
    });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};

const addChallange = async (req, res) => {
  try {
    const { startDate, endDate, daysWeek, timesPerDay, ChallengeId, stretegy } = req.body;
    console.log("data", startDate)
    const chllenge = new addChallenge({
      startDate,
      endDate,
      daysWeek,
      timesPerDay,
      ChallengeId,
      stretegy
    })
    await chllenge.save()
    res.status(200).json({ message: "Chllenge Created", data: chllenge });

  }
  catch (err) {
    res.status(500).json({ error: err });

  }
};

const getchllenge = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    const challenges = await addChallenge.find({ userId: req.userId });

    res.status(200).json({ challenges });

  }
  catch (err) {
    res.status(500).json({ "Error": err });

  }
}

const addLogToChallenge = async (req, res) => {
  try {
    const token = req.headers.authorization; // token from header
    const { id, note } = req.body;  // challengeId = MongoDB _id

    // find challenge by _id and token
    const challenge = await addChallenge.findOne({ userId: req.userId, ChallengeId: id });

    const today = new Date();
    const options = { weekday: "short" };
    const day = today.toLocaleDateString("en-US", options);

    console.log(day);

    console.log("chhlenge logs", challenge.logs.length)
    console.log("chhlenge", challenge.logs)
    console.log("note", note)
    console.log("timesPerDay",challenge.timesPerDay)



     if (!challenge) {
      return res.status(404).json({ error: "Challenge not found or not authorized" });
    }
    const daysArray = challenge.daysWeek.split(",");
    console.log("daysArray",daysArray)
  
    if(challenge.logs.length<challenge.timesPerDay&&daysArray.includes(day)){
      // // create new log
    const logEntry = {
      note,
      time: new Date()
    };

    challenge.logs.push(logEntry);
    await challenge.save();

    res.json({ message: "Log added successfully", challenge });
      }
      else{
          return res.status(400).json({message:"you have reached your limit for the day"})
      }




   

  
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




module.exports = { register, login, profile, getAllUser, updateProfile, addChallange, getchllenge, addLogToChallenge, signup } 