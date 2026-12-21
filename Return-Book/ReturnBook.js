// localStorage.setItem("issuedBooks", JSON.stringify(issuedBooks));
let issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];
let returnBookTableBody = document.getElementById("returnBookTableBody");

returnBookTableBody.innerHTML = "";

issuedBooks.forEach(function (item, index) {
  returnBookTableBody.innerHTML += `
      
          <tr>
             
              <td>${index + 1}</td>
              <td>${item.memberName}</td>
              <td>${item.bookName}</td>
              <td>${item.issueDate}</td>
              <td>${item.returnDate}</td>
              <td>${item.status}</td>
                <td>
                       <button class="return-btn" onclick="returnBook(${index})">
                          Return Book
                       </button>
                </td>
          </tr>   

      `;
});

function returnBook(index) {
  issuedBooks[index].status = "Returned";

  localStorage.setItem("issuedBooks", JSON.stringify(issuedBooks));

  alert("Book Successfully Returned!");

  location.reload();
}



console.log(issuedBooks);
console.log(returnBookTableBody);