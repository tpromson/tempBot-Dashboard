# Temperature Sensor Dashboard

Dashboard นี้รวม Google Sheets sensor ทั้ง 21 ไฟล์ที่ส่งมาไว้ใน `app.js`

## วิธีเปิด

เปิดไฟล์นี้ใน browser:

```text
/Users/tpromson/Documents/New project/dashboard/index.html
```

## หมายเหตุ

- ถ้าหน้าโหลดข้อมูลไม่ได้ ให้ตรวจว่า Google Sheets แต่ละไฟล์เปิดสิทธิ์ให้บัญชี Google ใน browser อ่านได้
- ค่า `85` ถูกจัดเป็น `Sensor error`
- ค่า threshold เริ่มต้นตั้งไว้ที่ `2°C` ถึง `8°C` และแก้ได้จากช่องบน dashboard
- รายการไฟล์ทั้งหมดอยู่ในตัวแปร `SHEETS` ใน `app.js`
