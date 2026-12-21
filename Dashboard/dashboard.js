// alert("hello");

// Get data from LocalStorage
let members = JSON.parse(localStorage.getItem("members")) || [];
let books = JSON.parse(localStorage.getItem("books")) || [];
let issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];

let TotalBooks = books.length;
console.log("Total Books:", TotalBooks);

let totalMember = members.length;
console.log(`Total Members`, totalMember);

let issueBooks = issuedBooks.length;
console.log(`Total IssueBooks`, issueBooks);

let availableBooks = TotalBooks - issueBooks;
console.log("Available Books:", availableBooks);

document.getElementById("availableBooks").textContent = availableBooks;

if (availableBooks > 0) {
  document.getElementById("Books-Status").textContent = "Books Are available";
} else {
  document.getElementById("Books-Status").textContent = " No Books  available";
}

let recentActivitiesBody = document.getElementById("recentActivitiesBody");

if (issuedBooks.length > 0) {
  issuedBooks.forEach(function (item, index) {
    recentActivitiesBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.bookName}</td>
                <td>${item.memberName}</td>
                <td>${item.issueDate}</td>
                <td>${item.returnDate}</td>
                 <td>${item.status}</td>
            </tr>
        `;
  });
}

// Get Recent Books Table
let recentBooksBody = document.getElementById("recentBooksBody");

// Display Recent Books
if (books.length > 0) {
  recentBooksBody.innerHTML = "";

  books.forEach(function (item, index) {
    recentBooksBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.BookName}</td>
        <td>${item.authorName}</td>
        <td>${item.category}</td>
        <td>${item.isbn}</td>
        <td>${item.quantity}</td>
     
      </tr>
    `;
  });
} else {
  recentBooksBody.innerHTML = `
    <tr>
      <td colspan="6" class="text-center">No books available</td>
    </tr>
  `;
}

// let recentActivitiesBody = document.getElementById("recentActivitiesBody");

// if (issuedBooks.length > 0) {
//   recentActivitiesBody.innerHTML = "";

//   issuedBooks.forEach(function (item, index) {
//     recentActivitiesBody.innerHTML += `
//       <tr>
//         <td>${index + 1}</td>
//         <td>${item.bookName}</td>
//         <td>${item.memberName}</td>
//         <td>${item.issueDate}</td>
//         <td>${item.returnDate}</td>
//         <td>${item.status}</td>
//       </tr>
//     `;
//   });
// } else {
//   recentActivitiesBody.innerHTML = `
//     <tr>
//       <td colspan="6" class="text-center">
//         No activities available
//       </td>
//     </tr>
//   `;
// }

document.getElementById("totalBooks").textContent = TotalBooks;
document.getElementById("issuedBooks").textContent = issueBooks;
document.getElementById("totalMembers").textContent = totalMember;

// Check data
console.log("Books:", books);
console.log("Members:", members);
console.log("Issued Books:", issuedBooks);
