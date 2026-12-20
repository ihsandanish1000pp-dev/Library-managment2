
let books = JSON.parse(localStorage.getItem("books")) || [];
let members = JSON.parse(localStorage.getItem("members")) || [];
let issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];
let recentActivitiesBody = document.getElementById("recentActivitiesBody");
let BookForm = document.getElementById("bookForm");

BookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let BookName = document.getElementById("bookName").value;
  let authorName = document.getElementById("authorName").value;
  let category = document.getElementById("category").value;
  let isbn = document.getElementById("isbn").value;
  let quantity = document.getElementById("quantity").value;

  let NewBook = {
    BookName: BookName,
    authorName: authorName,
    category: category,
    isbn: isbn,
    quantity: quantity,
  };

  books.push(NewBook);
  alert("Book successFull Added");
  BookForm.reset();
  localStorage.setItem("books", JSON.stringify(books));
});

if (books.length > 0) {
  recentActivitiesBody.innerHTML = "";
  books.forEach(function (item, index) {
    recentActivitiesBody.innerHTML += `
      
          <tr> 
              <td> ${index + 1}</td>
              <td> ${item.BookName} </td>
              <td>${item.authorName}</td>
              <td> ${item.category}</td>
              <td>${item.isbn}</td>
              <td> ${item.quantity}</td>
          </tr>
      

      `;
  });
} else {
  recentActivitiesBody.innerHTML = `
    <tr>
      <td colspan="6" class="text-center">
        No books available
      </td>
    </tr>
  `;
}

console.log("Saved Books:", books);
console.log("LocalStorage:", localStorage.getItem("books"));
