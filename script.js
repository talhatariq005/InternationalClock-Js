let hour = document.getElementById("hour");
let minute = document.getElementById("minute");
let second = document.getElementById("second");
let timezoneSelect = document.getElementById("timezone-select");

let selectedZone = "local";

timezoneSelect.addEventListener("change", () => {
    selectedZone = timezoneSelect.value;
});

setInterval(() => {
    let d;
    if (selectedZone === "local") {
        d = new Date();
    } else {
        // Get time in selected timezone
        let now = new Date();
        let timeStr = now.toLocaleString("en-US", { timeZone: selectedZone });
        d = new Date(timeStr);
    }

    let htime = d.getHours();
    let mtime = d.getMinutes();
    let stime = d.getSeconds();

    let hrotation = 30 * htime + mtime / 2;
    let mrotation = 6 * mtime;
    let srotation = 6 * stime;

    hour.style.transform = `rotate(${hrotation}deg)`;
    minute.style.transform = `rotate(${mrotation}deg)`;
    second.style.transform = `rotate(${srotation}deg)`;
}, 1000);
