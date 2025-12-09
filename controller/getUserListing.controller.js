import User from "../models/user.schema.js";
import { arrayToObject } from "../utils/arrayToObject.js";

export const getUserListing = async (req, res) => {
    const { week_number } = req.body;


    const page = parseInt(req.query.page) || 1;        // page number
    const limit = parseInt(req.query.limit) || 10;     // items per page
    const skip = (page - 1) * limit;
    const users = await User.find({ week_day: { $in: week_number } })
        .select("name email week_day")
        .sort({ week_day: 1 })
        .skip(skip)
        .limit(limit);

    const result = arrayToObject(users);

    res.json({
        status_code: "200",
        message: "Users fetched successfully",
        data: result
    });
};
