import { calculateDistance } from "../utils/distanceCalculator.js";

export const getDistance = async (req, res) => {
    const { destination_lat, destination_long } = req.body;


    if (!destination_lat || !destination_long) {
            return res.json({
                status_code: 400,
                message: "Destination latitude and longitude required"
            });
        }

    
    const userLat = req.user.latitude;
    const userLong = req.user.longitude;
        console.log("User Coordinates:", userLat, userLong);
    

    const d =calculateDistance(destination_long, destination_lat, userLong, userLat);

    res.json({
        status_code: "200",
        message: "Distance calculated",
        distance: d.toFixed(2) + " km"
    });
}