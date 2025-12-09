import User from "../models/user.schema.js";


export const changeStatusController = async (req, res) => {
    await User.updateMany(
        {},
        [
            {
                $set: {
                    status: {
                        $cond: {
                            if: { $eq: ["$status", "active"] },
                            then: "inactive",
                            else: "active"
                        }
                    }
                }
            }
        ],
        { updatePipeline: true }
    );

    res.json({
        status_code: "200",
        message: "All users status updated successfully"
    });
}