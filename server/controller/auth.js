const DemoUser = require("../model/auth");
const crypto = require("crypto");
const { sendTestEmail } = require("../config/email");

// GENERATE SHORT, UNIQUE DEMO ID
const generateDemoId = async () => {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  let demoId;
  let exists = true;

  while (exists) {
    let code = "";

    for (let i = 0; i < 4; i++) {
      code += characters[
        crypto.randomInt(0, characters.length)
      ];
    }

    demoId = `HOUSE-${code}`;

    exists = await DemoUser.exists({ demoId });
  }

  return demoId;
};

// REGISTER DEMO CUSTOMER
const register = async (req, res) => {
  try {
    const { username, displayName, email } = req.body;

    if (!username || !displayName || !email) {
      return res.status(400).json({
        message: "Username, display name and email are required",
      });
    }

    const cleanUsername = username.trim().toLowerCase();
    const cleanDisplayName = displayName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
      return res.status(400).json({
        message: "Username must be 3–20 characters using letters, numbers or underscores",
      });
    }

    // if (!/^[^\s@]+@[^\s@]+\.test$/.test(cleanEmail)) {
    //   return res.status(400).json({
    //     message: "Use a fictional demo email ending in .test",
    //   });
    // }

    const existingUser = await DemoUser.findOne({
      $or: [
        { username: cleanUsername },
        { email: cleanEmail },
      ],
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Username or email already exists",
      });
    }

    const demoId = await generateDemoId();

    const user = await DemoUser.create({
      username: cleanUsername,
      displayName: cleanDisplayName,
      email: cleanEmail,
      demoId,
      role: "customer",
    });

    let emailPreview = null;

try {
  const emailInfo = await sendTestEmail({
    to: user.email,
    subject: "Welcome to THE HOUSE",
    html: `
      <div style="font-family: Arial; padding: 25px;">
        <h2>Welcome to THE HOUSE</h2>
        <p>Hello ${user.displayName},</p>
        <p>Your demo profile has been created.</p>
        <p>Your ID is:</p>
        <h2 style="color: #963ee8;">${user.demoId}</h2>
        <p>Keep this ID for your login.</p>
      
      </div>
       `
      ,
  });

  emailPreview = require("nodemailer").getTestMessageUrl(emailInfo);
} catch (emailError) {
  console.error("Test email failed:", emailError.message);
}

    return res.status(201).json({
      success: true,
      message: "Demo profile created successfully",
      user: {
        id: user._id,
        username: user.username,
        displayName: user.displayName,
        email: user.email,
        demoId: user.demoId,
        role: user.role,
      },
      emailPreview
    });
  } catch (error) {
    console.error("Registration error:", error.message);

    return res.status(500).json({
      message: "Registration failed",
    });
  }
};

// DEMO LOGIN
const login = async (req, res) => {
  try {
    const { username, demoId } = req.body;

    if (!username || !demoId) {
      return res.status(400).json({
        message: "Username and Demo ID are required",
      });
    }

    const user = await DemoUser.findOne({
      username: username.trim().toLowerCase(),
      demoId: demoId.trim().toUpperCase(),
      role: "customer",
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid username or Demo ID",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Demo profile found",
      user: {
        id: user._id,
        username: user.username,
        displayName: user.displayName,
        demoId: user.demoId,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      message: "Login failed",
    });
  }
};

// FIND DEMO ID USING USERNAME
const findId = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({
        message: "Username is required",
      });
    }

    const user = await DemoUser.findOne({
      username: username.trim().toLowerCase(),
      role: "customer",
    });

    if (!user) {
      return res.status(404).json({
        message: "No profile found",
      });
    }

    const emailInfo = await sendTestEmail({
      to: user.email,
      subject: "Your THE HOUSE  ID",
      html: `
        <div style="font-family: Arial; padding: 25px;">
          <h2>THE HOUSE</h2>
          <p>Hello ${user.displayName},</p>
          <p>Your  profile ID is:</p>
          <h2 style="color: #963ee8;">${user.demoId}</h2>
         
        </div>
         `  
        ,
    });

    const emailPreview = require("nodemailer").getTestMessageUrl(emailInfo);

    return res.status(200).json({
      success: true,
      message: "Demo ID email preview created",
      emailPreview,
    });

  } catch (error) {
    console.error("Find ID error:", error.message);

    return res.status(500).json({
      message: "Unable to create Demo ID email",
    });
  }
};
// CURRENT USER
const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      username: req.user.username,
      displayName: req.user.displayName,
      role: req.user.role,
    },
  });
};

// GET ALL USERS
const getUsers = async (req, res) => {
  try {
    const users = await DemoUser.find().select(
      "username displayName demoId role createdAt"
    );

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve users",
    });
  }
};

// GET USER BY ID
const getUserById = async (req, res) => {
  try {
    const user = await DemoUser.findById(req.params.id).select(
      "username displayName demoId role createdAt"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid user ID",
    });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const user = await DemoUser.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Demo profile deleted",
    });
  } catch (error) {
    return res.status(400).json({
      message: "Unable to delete user",
    });
  }
};

module.exports = {
  register,
  login,
  findId,
  getMe,
  getUsers,
  getUserById,
  deleteUser,
};