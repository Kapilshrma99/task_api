import User from "../models/user.schema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const createUser = async (req, res) => {
  try {
    const { name, email, password, address, latitude, longitude } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashed,
      address,
      latitude,
      longitude,
      status: "active",
      week_day: new Date().getDay(),
    });

    const token = jwt.sign(
      {
        id: newUser._id,
        latitude: newUser.latitude,
        longitude: newUser.longitude,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      status_code: "200",
      message: "User created successfully",
      data: {
        name,
        email,
        address,
        latitude,
        longitude,
        status: newUser.status,
        register_at: newUser.register_at,
        token,
      },
    });
  } catch (err) {
    res.json({ status_code: "500", message: err.message });
  }
};
