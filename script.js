let id = 0;
window.onload = function() {
  liff.init({ liffId: "2006584648-EWZyxD4p" }, function() {
    if (liff.isLoggedIn()) {
      const x = document.getElementById("abc");
      liff.getProfile()
        .then((profile) => {
          const userId = profile.userId;
          const name = profile.displayName;
          checkUserInSheet(userId);
          let content = setTimeout(showpage,3000);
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
  const googleAppsScriptUrl = 'https://script.google.com/macros/s/AKfycbyM-QYz_OHlnAaTmp9NcvrvB917QldK6lXpFKS7Yi81nvKjJT-wKegm4L9HPEOc2stC/exec';  // ใส่ URL ของ Web App ที่คุณสร้าง
  fetch(`${googleAppsScriptUrl}?userId=${userId}`)
    .then(response => response.json()) 
    .then(data => {
      console.log(data);
      console.log(data.message);
      if (data.message === "User not found") {
        // alert("not have");
        
      }
      else{
        const userId = data.userId;
        id = data.userId;
        const userName = data.name;
        const usertotal = data.total;
        $('#hello').text('ยินดีต้อนรับสู่ระบบแลกของ');
        $('#userName').text('สวัสดี ' + userName);
        $('#usertotal').text('คุณมีคะแนน ' + usertotal);
      }
    })
    .catch(err => {
      console.log("Error:", err);
    });
}
function showpage(){
  document.getElementById('preLoader').style.display='none';
  document.getElementById('pageContent').style.display='block';
}
function showload(){
    document.getElementById('preLoader').style.display = 'block';
    document.getElementById('pageContent').style.display = 'none';
    setTimeout(function() {
        document.getElementById('preLoader').style.display = 'none';
        document.getElementById('pageContent').style.display = 'block';
    }, 3000);
}
function updateData(){


              let output = 0;  // เก็บค่าของ select แต่ละตัว
                for (let i = 1; i <= 4; i++) {
                    let value = parseInt($('#select' + i).val(), 10); 
                    if(i==1) output=output+value*10 ;
                    if(i==2) output=output+value*20 ;
                    if(i==3) output=output+value*30 ;
                    if(i==4) output=output+value*40 ;
                    $('#select' + i).val(0); 
                }
                if(output>0) showload();
                console.log(id,output);
                // fetch('https://script.google.com/macros/s/AKfycbyM-QYz_OHlnAaTmp9NcvrvB917QldK6lXpFKS7Yi81nvKjJT-wKegm4L9HPEOc2stC/exec', {
                // method: 'POST',
                // body: new URLSearchParams({id: id, output: output}), // ส่งสองค่า
                // })
              fetch('https://script.google.com/macros/s/AKfycbyM-QYz_OHlnAaTmp9NcvrvB917QldK6lXpFKS7Yi81nvKjJT-wKegm4L9HPEOc2stC/exec', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/x-www-form-urlencoded', // ใช้สำหรับ URLSearchParams
                },
                body: new URLSearchParams({ id: id, output: output }), // ส่งข้อมูล
              })
              .then(response => response.json())
              .then(data => {
              console.log(data);
               if(data===0){
                  showAlert("กรุณาระบุจำนวน");
              }
              else if(data!=null){
                  $('#usertotal').text('คุณมีคะแนน ' + data);
                setTimeout(function() {
                liff.closeWindow(); // ปิดหน้าต่าง
                }, 3000);
              }

              else{
                   showAlert("คะแนนของท่านไม่เพียงพอ");
                   
              }
              })
              .catch(error => {
                  console.error('Error:', error);
              });

  }

function showAlert(message) {
  var alertBox = document.getElementById('custom-alert');
  var alertMessage = document.getElementById('alert-message');
  var closeButton = document.getElementById('close-alert');

  // แสดงข้อความใน alert
  alertMessage.textContent = message;

  // แสดง alert
  alertBox.style.display = 'flex';

  // ฟังก์ชันการปิด alert
  closeButton.onclick = function() {
    alertBox.style.display = 'none';
    if(message==="คะแนนของท่านไม่เพียงพอ"){
      liff.closeWindow();
    }
  };
}

// คลิกปิด alert เมื่อคลิกพื้นที่นอกกล่อง
window.onclick = function(event) {
  var alertBox = document.getElementById('custom-alert');
  if (event.target === alertBox) {
    alertBox.style.display = 'none';
    
  }
};


