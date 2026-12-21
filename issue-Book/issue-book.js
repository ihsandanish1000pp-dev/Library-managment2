// alert('Issue book')

let members = JSON.parse(localStorage.getItem("members")) || [];
let books = JSON.parse(localStorage.getItem("books")) || [];

let memberNameSelect = document.getElementById("memberName");
let bookNameSelect = document.getElementById("bookName");

let issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];
let issueBookForm = document.getElementById("issueBookForm");
issueBookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let memberName = document.getElementById("memberName").value;
  let bookName = document.getElementById("bookName").value;
  let issueDate = document.getElementById("issueDate").value;
  let returnDate = document.getElementById("returnDate").value;

  let NewBook = {
    memberName: memberName,
    bookName: bookName,
    issueDate: issueDate,
    returnDate: returnDate,
    status: "Issued",
  };
  issuedBooks.push(NewBook);

  alert("User SuccessFully Added");
  localStorage.setItem("issuedBooks", JSON.stringify(issuedBooks));
  issueBookForm.reset();
});

members.forEach(function (item) {
  memberNameSelect.innerHTML += `
    <option value="${item.memberName}">
      ${item.memberName}
    </option>
  `;
});

books.forEach(function (item) {
  bookNameSelect.innerHTML += `
    <option value="${item.BookName}">
      ${item.BookName}
    </option>
  `;
});


console.log(books[0]);
console.log(bookNameSelect.innerHTML);

console.log(members);
console.log(books);
console.log(memberNameSelect);
console.log(bookNameSelect);