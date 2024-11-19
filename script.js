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
  const googleAppsScriptUrl = 'https://script.google.com/macros/s/AKfycbx2JxGs_gbanuB1CT6oMrK9prxHy2ETBQiTPuCohC953D5x8vB5G7f9XzxMNJV6zSczDQ/exec';  // ใส่ URL ของ Web App ที่คุณสร้าง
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
                console.log(id,output);
                fetch('https://script.google.com/macros/s/AKfycbx2JxGs_gbanuB1CT6oMrK9prxHy2ETBQiTPuCohC953D5x8vB5G7f9XzxMNJV6zSczDQ/exec', {
                method: 'POST',
                body: new URLSearchParams({id: id, output: output}), // ส่งสองค่า
                })    
              .then(response => response.json())
              .then(data => {
              console.log(data); // รับข้อความตอบกลับจาก Google Apps Script
              })
              .catch(error => {
                  console.error('Error:', error);
              });

            


                
                // if(output>0) showload();
                
//     google.script.run.withSuccessHandler(function(res) {
//       if(res==='0'){
//           showAlert("กรุณาระบุจำนวน");
//       }
//       else if(res!=null){
//           $('#score').text('คุณมีคะแนน ' + res);
//       }
      
//       else{
//            showAlert("คะแนนของท่านไม่เพียงพอ");
//       }
//       console.log(res,typeof(res))
//       console.log(res);
//     }).updatedata(id,output);   
  }
