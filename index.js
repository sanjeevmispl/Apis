const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
// const admin = require("firebase-admin");

// Load your Firebase service account key with update

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });
const authMiddleware = require('./middleware/authMiddleware')
const signupValidatorMiddleware = require('./middleware/signupValidator')



const app = express();

// Middleware
app.use(express.json());




// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/authDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));
// const deviceToken = "fdXSkzvJS8eTRl_2B3OYA5:APA91bFGltHl0ZVB8Auhjhyg3YMvMgngdGVB8kEMQgYBsAndc375Hv-P4EKuD-x3PMh0MdsfZbGMvV1ufS-fJuek-EOrKzhONxqoXUNQkAR4KRdXnXNx1F8"; // Replace with actual token from mobile

// const message = {
//   notification: {
//     title: "Hello 🚀",
//     body: "This notification was scheduled 1 minute ago",
//   },
//   token: deviceToken,
// };
// setTimeout(async () => {
//   try {
//     const response = await admin.messaging().send(message);
//     console.log("✅ Notification sent:", response);
//   } catch (error) {
//     console.error("❌ Error sending notification:", error);
//   }
// }, 60 * 1000); 
// const sendNotification = async (deviceToken, title, body) => {
//   const message = {
//     notification: {
//       title: title,
//       body: body,
//     },
//     token: deviceToken, // Device FCM token from mobile app
//   };

//   try {
//     const response = await admin.messaging().send(message);
//     console.log("✅ Notification sent:", response);
//   } catch (error) {
//     console.error("❌ Error sending notification:", error);
//   }
// };

// Example usage
// sendNotification(deviceToken, "Hello!", "This is a test notification.");
// Dummy route test
app.get("/", (req, res) => {
  console.log("🔥 Root route hit!");
  res.send("Hello from Express");
});

// Import controller
const authController = require("./controllers/authController");


// Register route
app.post("/auth/register", authController.register);
app.post("/auth/login", authController.login);
app.get("/auth/profile", authController.profile);
app.get("/auth/getAllUser", authController.getAllUser);
app.post("/auth/update_profile",authMiddleware, authController.updateProfile);
app.post("/AddChallege",authMiddleware, authController.addChallange);
app.get("/getchllenge",authMiddleware, authController.getchllenge);
app.post("/addLogToChallenge",authMiddleware, authController.addLogToChallenge);
app.post("/signup",signupValidatorMiddleware, authController.signup);



app.use(express.static(path.join(__dirname, "public")));
app.use("/public", express.static(path.join(__dirname, "public")));

app.get('/myWebPage', (req, res) => {
  res.send(`
       <h1>Home Page changes 🚀</h1>
    <p>Click below to go to next page:</p>
    <button onclick="window.location.href='/next'">Go to Next Page</button>

  `);
});

app.get('/next', (req, res) => {
  res.send(`
    <h1>Next Page 🎉</h1>
    <button onclick="window.location.href='/'">Back to Home</button>
  `);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});