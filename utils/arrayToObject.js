export const arrayToObject = (array) => {
    const weekNames = [
        "sunday", "monday", "tuesday",
        "wednesday", "thursday", "friday", "saturday"
    ];
    const result = array.reduce((acc, user) => {
        const day = weekNames[user.week_day];
        (acc[day] ||= []).push({
            name: user.name,
            email: user.email,
        });
        return acc;
    }, {});
    return result;
}