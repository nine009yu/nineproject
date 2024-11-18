window.onload = function() {
  liff.init({ liffId: "2006584648-EWZyxD4p" }, function() {
    if (liff.isLoggedIn()) {
      const x = document.getElementById("abc");
      liff.getProfile()
        .then((profile) => {
          const userId = profile.userId;
          const name = profile.displayName;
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


function checkUserInSheet(userId) {
  const googleAppsScriptUrl = 'https://script.google.com/macros/s/AKfycbxHMOqxxRyI8EMoSkLeOSuec4h8RIDjAW1yeKOhBYAbkbfSadOCepcMzEPzLeIA04A98Q/exec';  // ใส่ URL ของ Web App ที่คุณสร้าง
  fetch(`${googleAppsScriptUrl}?userId=${userId}`)
    .then(response => response.json()) 
    .then(data => {
      console.log(data);
      if (!data || data.length === 0 ) {
        alert("not have");
        
      }
      else{
        const userId = data.userId;
        const userName = data.name;
        const usertotal = data.total;
        document.getElementById("userId").innerText = userId;
        document.getElementById("userName").innerText = userName;
        document.getElementById("usertotal").innerText = usertotal;
      }
    })
    .catch(err => {
      console.log("Error:", err);
    });
}
