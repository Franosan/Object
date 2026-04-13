"use strict";

const user = {
  username: "",
  role: "",
  password: "",
  isSignedUp: false,
  active: false,

  banUser: function () {
    this.username = "";
    this.password = "";
    this.role = "";
    this.active = false;
  },

  authoriseUser: function () {
    if (this.role === "admin") {
      console.log("Authorise User:", "You are already admin");
    } else {
      this.role = "admin";
    }
  },

  seeControlPanel: function () {
    if (this.role === "admin") {
      console.log("Najljepse:", "Sise, Kurcevi, Picke sve bas i masu");
    } else {
      console.log("Control Panel:", "You don't have permission to see CP!");
    }
  },

  signUp: function () {
    let usernamePrompt = prompt("Choose username!");
    this.setUsername(usernamePrompt);
    let passwordPrompt = prompt("Choose password!");
    this.confirmPassword(passwordPrompt);
    if (this.isSignedUp === true) {
      alert("You are already signed up!");
    } else {
      this.setSignedUp();
    }
    this.setRole("regularUser");
    this.setIsActive();
    // this.authoriseUser();
  },

  confirmPassword: function (passwordNew) {
    let confirmPasswordPrompt = prompt("Confirm password!");
    if (confirmPasswordPrompt === passwordNew) {
      this.password = passwordNew;
    } else {
      alert(`Password is not same, first password was "${passwordNew}"`);
      return this.confirmPassword(passwordNew);
    }
  },

  setUsername: function (userNew) {
    if (userNew.length > 6) {
      this.username = userNew;
    } else {
      alert("Username needs to be longer than 6 letters");
      return this.signUp();
    }
  },

  setSignedUp: function () {
    this.isSignedUp = true;
    if (typeof this.isSignedUp === "boolean") {
      return this.isSignedUp;
    } else {
      return "Error";
    }
  },

  setIsActive: function () {
    return (this.active = true);
  },

  setRole: function (newRole) {
    if (newRole === "admin" && this.role === "admin") {
      console.log("Set Role:", "You are already admin");
      return (this.role = newRole);
    } else if (newRole === "user" && this.role === "user") {
      console.log("Set Role:", "You are already regularUser");
      return (this.role = newRole);
    } else if (newRole === "admin" || newRole === "regularUser") {
      return (this.role = newRole);
    } else if (newRole !== "admin" || newRole !== "regularUser") {
      console.log("Set Role:", "Role has to be admin or regularUser");
      return (this.role = "");
    }
  },
};

user.signUp();
console.log("Object:", user);
user.seeControlPanel();

// NIZOVI =====================================================================================================
// const fruits = ["apple", "banana", "orange"];
// console.log("label:", fruits[0], fruits[fruits.length - 1]);
// fruits[1] = "pear";
// console.log("label:", fruits);
// fruits.push("grape");
// console.log("label:", fruits);
// fruits.pop();
// console.log("label:", fruits);
// console.log("label:", fruits.length);
