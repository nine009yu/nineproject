window.onload = function() {
  liff.init({ liffId: "2006584648-EWZyxD4p" }, function() {
    if (liff.isLoggedIn()) {
      const x = document.getElementById("abc");
      // x.onclick = function() {
      //   profile();
      // };
      // profile();
      liff.getProfile()
        .then((profile) => {
          const userId = profile.userId;
          const name = profile.displayName;
      // document.getElementById("userId").innerText = userId;
      // document.getElementById("userName").innerText = name;

      // เรียกฟังก์ชันตรวจสอบ userId ใน Google Sheets
      checkUserInSheet(userId);
    })
    .catch((err) => {
      console.log("error", err);
    });
    } else {
      liff.login();
    }
  });
}

function profile() {
  liff.getProfile()
    .then((profile) => {
      const userId = profile.userId;
      const name = profile.displayName;
      // document.getElementById("userId").innerText = userId;
      // document.getElementById("userName").innerText = name;

      // เรียกฟังก์ชันตรวจสอบ userId ใน Google Sheets
      checkUserInSheet(userId);
    })
    .catch((err) => {
      console.log("error", err);
    });
}

function checkUserInSheet(userId) {
  const googleAppsScriptUrl = 'https://script.google.com/macros/s/AKfycbxHMOqxxRyI8EMoSkLeOSuec4h8RIDjAW1yeKOhBYAbkbfSadOCepcMzEPzLeIA04A98Q/exec';  // ใส่ URL ของ Web App ที่คุณสร้าง

  // ส่งคำขอไปยัง Google Apps Script พร้อม userId
  fetch(`${googleAppsScriptUrl}?userId=${userId}`)
    .then(response => response.json())  // แปลงการตอบกลับเป็น JSON
    .then(data => {
      console.log(data);
      if (!data || data.length === 0 ) {
        alert("have");
      }
      else{
         alert("not have");
      }
      if (data.message === "User not found") {
        alert("User not found in the Google Sheet.");
      } else {
        // ดึงข้อมูลจาก Google Sheets ที่ได้รับ
        const userId = data.userId;
        const userName = data.name;
        const usertotal = data.total;
        
        // แสดงผลข้อมูล
        document.getElementById("userId").innerText = userId;
        document.getElementById("userName").innerText = userName;
        document.getElementById("usertotal").innerText = usertotal;
        // alert(`User found: ${userName}, total: ${usertotal}`);
      }
    })
    .catch(err => {
      console.log("Error:", err);
    });
}
