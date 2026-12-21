let books = JSON.parse(localStorage.getItem("books")) || [];

let bookTableBody = document.getElementById("bookTableBody");

bookTableBody.innerHTML = "";

books.forEach(function (item, index) {
  bookTableBody.innerHTML += `
    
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
