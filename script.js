window.onload = function() {
  liff.init({ liffId: "2006584648-EWZyxD4p" }, function() {
    if (liff.isLoggedIn()) {
      const x = document.getElementById("abc");
      x.onclick = function() {
        profile();
      };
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
      document.getElementById("userId").innerText = userId;
      document.getElementById("userName").innerText = name;

      // เรียกฟังก์ชันตรวจสอบ userId ใน Google Sheets
      checkUserInSheet(userId);
    })
    .catch((err) => {
      console.log("error", err);
    });
}

function checkUserInSheet(userId) {
  const googleAppsScriptUrl = 'https://script.google.com/macros/s/AKfycbyTEHapFcPLU0q3IT9FhKQyQ4G8p1PYwygDpaL2CJJIl21VTMbUFs4ktiao6CJFhHrwZw/exec';  // ใส่ URL ของ Web App ที่คุณสร้าง

  // ส่งคำขอไปยัง Google Apps Script พร้อม userId
  fetch(`${googleAppsScriptUrl}?userId=${userId}`)
    .then(response => response.text())
    .then(data => {
      if (data === "User found") {
        console.log("User found in the Google Sheet!")
        alert("User found in the Google Sheet!");
      } else {
        console.log("User not found in the Google Sheet.")
        alert("User not found in the Google Sheet.");
      }
    })
    .catch(err => {
      console.log("Error:", err);
    });
}
