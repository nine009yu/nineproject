document.addEventListener("DOMContentLoaded", function () {
  function setVH() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }
  window.addEventListener('resize', setVH);
  window.addEventListener('orientationchange', setVH);
  window.addEventListener('DOMContentLoaded', setVH);
  
  let id = 0;
  let usertotal;

  liff.init({ liffId: "2006584648-EWZyxD4p" }, function () {
    if (liff.isLoggedIn()) {
      const x = document.getElementById("abc");
      liff
        .getProfile()
        .then((profile) => {
          const userId = profile.userId;
          const name = profile.displayName;
          checkUserInSheet(userId);
          setTimeout(showpage, 3000);
        })
        .catch((err) => {
          console.log("error", err);
        });
    } else {
      liff.login();
    }
  });

  let url =
    "https://script.google.com/macros/s/AKfycbz1u-RyjdexN36OmJ4Q0gNo4psloAL45Hl9rFeEWz7V02AoGQDeMae6BBAu92RssHKb/exec";
  function checkUserInSheet(userId) {
    const googleAppsScriptUrl = url; // ใส่ URL ของ Web App ที่คุณสร้าง
    fetch(`${googleAppsScriptUrl}?userId=${userId}`)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        console.log(data.message);
        if (data.message === "User not found") {
          showAlert("คุณไม่สามารถใช้บริการได้");
          setTimeout(function () {
            liff.closeWindow(); // ปิดหน้าต่าง
          }, 5000);
        } else {
          const userId = data.userId;
          id = data.userId;
          const userName = data.name;
          usertotal = data.total;
          // $('#hello').text('ยินดีต้อนรับสู่ระบบแลกของ');
          $("#userName").text("สวัสดี " + userName);
          $("#usertotal").text("คุณมีคะแนน " + usertotal);
        }
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  }
  function showpage() {
    document.getElementById("preLoader").style.display = "none";
    document.getElementById("pageContent").style.display = "block";
  }
  function showload() {
    document.getElementById("preLoader").style.display = "block";
    document.getElementById("pageContent").style.display = "none";
    setTimeout(function () {
      document.getElementById("preLoader").style.display = "none";
      document.getElementById("pageContent").style.display = "block";
    }, 3000);
  }

  const quantityBtns = document.querySelectorAll(".quantity-btn");
  const quantityDisplays = document.querySelectorAll(".quantity-display");
  let cartItems = 0;
  let totalPoints = 0;

  // คะแนนสินค้า
  const points = [10, 20, 30, 40];

  // เก็บจำนวนสินค้าที่ผู้ใช้เลือก
  let selectValues = [0, 0, 0, 0]; // ตั้งค่าเริ่มต้น (สมมติว่ามี 4 รายการ)

  quantityBtns.forEach((btn, index) => {
    btn.addEventListener("click", function () {
      const isIncrement = this.classList.contains("plus");
      const displayIndex = Math.floor(index / 2);
      let quantity = parseInt(quantityDisplays[displayIndex].textContent);

      if (isIncrement) {
        if (quantity < 3) {
          quantity++;
          cartItems++;
          totalPoints += points[displayIndex];
          selectValues[displayIndex] = quantity; // อัปเดตจำนวนสินค้าใน Array
        } else {
          showAlert("สามารถเลือกสินค้าได้ไม่เกิน 3 ชิ้นต่อรายการ");
          return;
        }
      } else if (quantity > 0) {
        quantity--;
        cartItems--;
        totalPoints -= points[displayIndex];
        selectValues[displayIndex] = quantity; // อัปเดตจำนวนสินค้าใน Array
      }

      quantityDisplays[displayIndex].textContent = quantity;
      document.getElementById("cart-items").textContent = cartItems;
      document.querySelector(".cart-points").textContent = totalPoints;
    });
  });

  // ปุ่มแลกของ
  document
    .getElementById("checkout-btn")
    .addEventListener("click", function () {
      if (totalPoints > 0 && totalPoints <= usertotal) {
        showload();
        fetch(url, {
          method: "POST",
          body: new URLSearchParams({
            id: id,
            output: totalPoints,
            select: selectValues,
          }),
        })
          .then((response) => response.json())
          .then((data) => {
            console.log(data);
            if (data) {
              // อัพเดทคะแนนของผู้ใช้
              $("#usertotal").text("คุณมีคะแนน " + data);

              // เคลียร์จำนวนสินค้าที่เลือก
              selectValues = [0, 0, 0, 0]; // รีเซ็ตค่า selectValues
              cartItems = 0; // รีเซ็ตจำนวนสินค้าในตะกร้า
              totalPoints = 0; // รีเซ็ตคะแนนรวม

              // รีเซ็ต UI
              quantityDisplays.forEach(function (display) {
                display.textContent = "0"; // รีเซ็ตจำนวนสินค้าใน UI
              });
              document.getElementById("cart-items").textContent = cartItems; // แสดงจำนวนสินค้าตะกร้า
              document.querySelector(".cart-points").textContent = totalPoints; // แสดงคะแนนรวม

              setTimeout(function () {
                liff.closeWindow(); // ปิดหน้าต่างหลังจาก 3 วินาที
              }, 3000);
            }
          })
          .catch((error) => {
            console.error("Error:", error);
          });
      } else if (totalPoints > usertotal) {
        showAlert("คะแนนของท่านไม่เพียงพอ");
      } else {
        showAlert("กรุณาเลือกสินค้าก่อนทำการแลกของ");
      }
    });

  // แสดงแจ้งเตือน
  function showAlert(message) {
    document.getElementById("alert-message").textContent = message;
    document.getElementById("custom-alert").style.display = "block";
    document.getElementById("overlay").style.display = "block";
  }

  // ปิดแจ้งเตือน
  document.getElementById("close-alert").addEventListener("click", function () {
    var message = document.getElementById("alert-message").textContent;
    console.log("ข้อความใน alert: " + message); // แสดงข้อความใน console
    if (
      message === "คะแนนของท่านไม่เพียงพอ" ||
      message === "คุณไม่สามารถใช้บริการได้"
    ) {
      liff.closeWindow();
    }

    // ปิด alert และ overlay
    document.getElementById("custom-alert").style.display = "none";
    document.getElementById("overlay").style.display = "none";
  });
});
