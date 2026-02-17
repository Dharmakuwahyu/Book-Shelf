const STORAGE_KEY = "BOOKSHELF_APPS";
let books = [];

// Cek apakah localStorage tersedia
function isStorageExist() {
  if (typeof Storage === undefined) {
    alert("Browser kamu tidak mendukung localStorage");
    return false;
  }
  return true;
}

// Simpan ke localStorage
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

// Ambil data dari localStorage
function loadDataFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    books = JSON.parse(data);
  }
}

// Render rak buku
function renderBooks() {
  const incompleteBookList = document.getElementById("incompleteBookList");
  const completeBookList = document.getElementById("completeBookList");

  incompleteBookList.innerHTML = "";
  completeBookList.innerHTML = "";

  for (const book of books) {
    const bookElement = makeBookElement(book);
    if (book.isComplete) {
      completeBookList.appendChild(bookElement);
    } else {
      incompleteBookList.appendChild(bookElement);
    }
  }
}

// Buat elemen buku
function makeBookElement(book) {
  const bookItem = document.createElement("div");
  bookItem.classList.add("book-item");
  bookItem.setAttribute("data-bookid", book.id);
  bookItem.setAttribute("data-testid", "bookItem");

  const title = document.createElement("h3");
  title.setAttribute("data-testid", "bookItemTitle");
  title.innerText = book.title;

  const author = document.createElement("p");
  author.setAttribute("data-testid", "bookItemAuthor");
  author.innerText = "Penulis: " + book.author;

  const year = document.createElement("p");
  year.setAttribute("data-testid", "bookItemYear");
  year.innerText = "Tahun: " + book.year;

  const actionDiv = document.createElement("div");
  actionDiv.classList.add("book-actions");

  // Tombol pindah rak
  const toggleButton = document.createElement("button");
  toggleButton.setAttribute("data-testid", "bookItemIsCompleteButton");
  toggleButton.innerText = book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca";
  toggleButton.addEventListener("click", function () {
    book.isComplete = !book.isComplete;
    saveData();
    renderBooks();
  });

  // Tombol hapus
  const deleteButton = document.createElement("button");
  deleteButton.setAttribute("data-testid", "bookItemDeleteButton");
  deleteButton.innerText = "Hapus Buku";
  deleteButton.addEventListener("click", function () {
    books = books.filter((b) => b.id !== book.id);
    saveData();
    renderBooks();
  });

  // Tombol edit (opsional)
  const editButton = document.createElement("button");
  editButton.setAttribute("data-testid", "bookItemEditButton");
  editButton.innerText = "Edit Buku";
  editButton.addEventListener("click", function () {
    document.getElementById("bookFormTitle").value = book.title;
    document.getElementById("bookFormAuthor").value = book.author;
    document.getElementById("bookFormYear").value = book.year;
    document.getElementById("bookFormIsComplete").checked = book.isComplete;

    // Hapus buku lama dulu
    books = books.filter((b) => b.id !== book.id);
    saveData();
    renderBooks();
  });

  actionDiv.appendChild(toggleButton);
  actionDiv.appendChild(deleteButton);
  actionDiv.appendChild(editButton);

  bookItem.appendChild(title);
  bookItem.appendChild(author);
  bookItem.appendChild(year);
  bookItem.appendChild(actionDiv);

  return bookItem;
}

// Tambah buku dari form
document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("bookFormTitle").value;
  const author = document.getElementById("bookFormAuthor").value;
  const year = Number(document.getElementById("bookFormYear").value);
  const isComplete = document.getElementById("bookFormIsComplete").checked;

  const newBook = {
    id: +new Date(),
    title,
    author,
    year,
    isComplete,
  };

  books.push(newBook);
  saveData();
  renderBooks();

  this.reset();
});

// Pencarian buku
document.getElementById("searchBook").addEventListener("submit", function (e) {
  e.preventDefault();
  const query = document.getElementById("searchBookTitle").value.toLowerCase();

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(query)
  );

  const incompleteBookList = document.getElementById("incompleteBookList");
  const completeBookList = document.getElementById("completeBookList");

  incompleteBookList.innerHTML = "";
  completeBookList.innerHTML = "";

  for (const book of filteredBooks) {
    const bookElement = makeBookElement(book);
    if (book.isComplete) {
      completeBookList.appendChild(bookElement);
    } else {
      incompleteBookList.appendChild(bookElement);
    }
  }
});

// Inisialisasi
document.addEventListener("DOMContentLoaded", function () {
  if (isStorageExist()) {
    loadDataFromStorage();
    renderBooks();
  }
});

