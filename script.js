// ====== ข้อมูลจังหวัดและอำเภอ ======
const thailandData = {
    "เชียงใหม่": ["เมืองเชียงใหม่", "แม่ริม", "หางดง", "จอมทอง"],
    "กรุงเทพมหานคร": ["บางรัก", "จตุจักร", "ลาดพร้าว"],
    "ภูเก็ต": ["เมืองภูเก็ต", "กะทู้", "ถลาง"],
    "ขอนแก่น": ["เมืองขอนแก่น", "บ้านไผ่", "น้ำพอง"]
};
// ====== ดึง select มาใช้งาน ======
const provinceSelect = document.getElementById("provinceSelect");
const districtSelect = document.getElementById("districtSelect");
const infoBox = document.getElementById("infoBox");
// ====== โหลดจังหวัดลง dropdown ======
for (let province in thailandData) {

    // สร้าง option ใหม่
    let option = document.createElement("option");

    option.value = province;
    option.textContent = province;

    // ใส่ option ลง dropdown
    provinceSelect.appendChild(option);
}
// ====== เมื่อเลือกจังหวัด ======
provinceSelect.addEventListener("change", function () {

    // เคลียร์อำเภอเก่า
    districtSelect.innerHTML = '<option value="">-- เลือกอำเภอ --</option>';

    // เก็บค่าจังหวัดที่เลือก
    let selectedProvince = this.value;

    // ตรวจสอบว่ามีข้อมูลหรือไม่
    if (selectedProvince) {

        let districts = thailandData[selectedProvince];

        // ใส่อำเภอลง dropdown
        districts.forEach(function (district) {

            let option = document.createElement("option");

            option.value = district;
            option.textContent = district;

            districtSelect.appendChild(option);
        });

        // แสดงข้อมูลจังหวัด
        infoBox.textContent = "คุณกำลังดูจังหวัด " + selectedProvince;
    }
});
// ====== เมื่อเลือกอำเภอ ======
districtSelect.addEventListener("change", function () {

    let province = provinceSelect.value;
    let district = this.value;

    if (district) {
        infoBox.textContent =
            "คุณเลือก อำเภอ " + district + " จังหวัด " + province;
    }
});
