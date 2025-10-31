$(document).ready(() => {
  $("#signupForm").submit(function(e){
    e.preventDefault();

    let username = $("#username").val();
    let password = $("#password").val();
    let valid = true;

    if(username){
      username = username.trim();
      if(username.length <= 4){
        valid = false;
        $("#msg").text("Invalid username").css("color","red");
      }
    }

    if(password){
      password = password.trim();
      if(password.length <= 5){
        valid = false;
        $("#msg").text("Invalid password").css("color","red");
      }
    }

    if(username == "" || username.trim().length == 0){
      valid = false;
      $("#msg").text("Invalid username").css("color","red");
    }

    if(password == "" || password.trim().length == 0){
      valid = false;
      $("#msg").text("Invalid password").css("color","red");
    }

    if(valid){
      //API CALL
      $("#msg").text("Form submitted").css("color","green");
      this.reset();
    }

  });
});
