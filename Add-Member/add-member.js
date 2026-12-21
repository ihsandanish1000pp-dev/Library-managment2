let members = JSON.parse(localStorage.getItem("members")) || [];

let memberForm = document.getElementById("memberForm");

memberForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let memberName = document.getElementById("memberName").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  let membershipDate = document.getElementById("membershipDate").value;

  // Name Validation
  if (memberName.trim().length < 3) {
    alert("Member name must be at least 3 characters!");
    return;
  }

  // Email Validation
  if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email!");
    return;
  }

  // Phone Validation
  if (!/^[0-9]{11}$/.test(phone)) {
    alert("Enter a valid 11-digit phone number!");
    return;
  }

  // Address Validation
  if (address.trim().length < 5) {
    alert("Address must be at least 5 characters!");
    return;
  }

  // Membership Date Validation
  if (new Date(membershipDate) > new Date()) {
    alert("Membership date cannot be in the future!");
    return;
  }

  // Duplicate Email Check
  let existingMember = members.find(function (item) {
    return item.email === email;
  });

  if (existingMember) {
    alert("Email already exists!");
    return;
  }

  // Duplicate Phone Check
  let existingPhone = members.find(function (item) {
    return item.phone === phone;
  });

  if (existingPhone) {
    alert("Phone number already exists!");
    return;
  }

  // Create New Member
  let Newmember = {
    memberId: Date.now(),
    memberName: memberName,
    email: email,
    phone: phone,
    address: address,
    membershipDate: membershipDate,
  };

  // Add Member
  members.push(Newmember);

  // Save Data
  localStorage.setItem("members", JSON.stringify(members));

  // Reset Form
  memberForm.reset();

  alert("Member Successfully Added");

  console.log("New Member:", Newmember);
});
