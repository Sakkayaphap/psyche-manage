// Simple Mock Database
const activitiesData = {
    joined: {
        "1": {
            id: "1",
            title: "ค่ายเจาะจิต 2026",
            role: "เนื้อหา",
            announcement: ["- ประชุมฝ่าย 2 ทุ่ม", "- ประชุมรวม 10/12/69"],
            progressItems: 2,
            totalItems: 5,
            budgetProgress: 2500,
            budgetTotal: 50000,
            driveLink: "https://drive.google.com/drive/folders/activity_1_docs",
            tasks: [
                { name: "คิดกิจกรรม", date: "8/12/69", status: "red" },
                { name: "สั่งของ", date: "9/12/69", status: "red" },
                { name: "บรีฟงานพี่ฐาน", date: "20/12/69", status: "yellow" }
            ]
        },
        "2": {
            id: "2",
            title: "ค่ายสามพบ 2026",
            role: "พี่ฐาน",
            announcement: ["- รอนัดหมายฝ่าย", "- เตรียมสันทนาการ"],
            progressItems: 0,
            totalItems: 2,
            budgetProgress: 12000,
            budgetTotal: 50000,
            driveLink: "https://drive.google.com/drive/folders/activity_2_docs",
            tasks: [
                { name: "จองรถ", date: "15/7/70", status: "green" },
                { name: "เตรียมผ้าขาวม้า", date: "16/7/70", status: "yellow" }
            ]
        }
    },
    news: {
        "3": {
            title: "ค่ายจิตอาสานามัย",
            desc: "เพียงแค่เธอ รับมันไป ความหวังดีจากฉัน...",
            date: "2/9/70"
        }
    }
};

function navigateTo(url) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const separator = url.includes('?') ? '&' : '?';
    window.location.href = id ? `${url}${separator}id=${id}` : url;
}

console.log("App initialized with data support");
