enum WeekDays {
    Monday = "Thứ hai",
    Tuesday = "Thứ ba",
    Wednesday = "Thứ tư",
    Thursday = "Thứ năm",
    Friday = "Thứ sáu",
    Saturday = "Thứ bảy",
    Sunday = "Chủ nhật"
}

let weekDays = WeekDays;

for (let day in weekDays) {
    if (isNaN(Number(day))) {
        console.log(day);
    }
}