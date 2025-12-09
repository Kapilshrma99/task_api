import toRad from "./toRad.js"

export const calculateDistance = (destination_long, destination_lat, userLong, userLat) => {

const R = 6371; 
    const d =
        R *
        Math.acos(
            Math.cos(toRad(destination_lat)) *
                Math.cos(toRad(userLat)) *
                Math.cos(toRad(userLong) - toRad(destination_long)) +
                Math.sin(toRad(destination_lat)) * Math.sin(toRad(userLat))
        );

    return d;
}