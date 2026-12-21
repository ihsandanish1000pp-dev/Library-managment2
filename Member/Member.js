let members = JSON.parse(localStorage.getItem("members")) || [];
let memberTableBody = document.getElementById("memberTableBody");

memberTableBody.innerHTML = "";

members.forEach(function (item, index) {
  memberTableBody.innerHTML += `
      
         <tr>
            <td>${index + 1}</td>
            <td>${item.memberName}</td>
            <td>${item.email}</td>
            <td>${item.phone}</td>
            <td>${item.address}</td>
            <td>${item.membershipDate}</td>
        </tr>
    `;
});
