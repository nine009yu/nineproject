window.onload = function(){
  liff.init({liffId: "2006584648-EWZyxD4p"}, function() {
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

function sendMessage() {
  liff.sendMessages([
    {
      type: "text",
      text: "Hello, nine!",
    },
  ])
  .then(() => {
    liff.closeWindow();
  })
  .catch((err) => {
    console.log("error", err);
  });
}

function profile() {
  liff.getProfile()
  .then((profile) => {
    const userId = profile.userId;
    const name = profile.displayName;
    document.getElementById("userId").innerText = userId;
    document.getElementById("userName").innerText = name;
  })
  .catch((err) => {
    console.log("error", err);
  });
}
