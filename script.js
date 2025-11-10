// Library Management System - JavaScript

// Sample data (simulating backend)
let books = [
    { isbn: '978-0134685991', title: 'Effective Java', author: 'Joshua Bloch', category: 'Programming', available: true },
    { isbn: '978-0596009205', title: 'Head First Design Patterns', author: 'Eric Freeman', category: 'Programming', available: true },
    { isbn: '978-0321356680', title: 'Effective C++', author: 'Scott Meyers', category: 'Programming', available: true },
    { isbn: '978-0132350884', title: 'Clean Code', author: 'Robert Martin', category: 'Programming', available: true },
    { isbn: '978-0201633610', title: 'Design Patterns', author: 'Gang of Four', category: 'Programming', available: true }
];

let students = [
    { id: 'LIB001', name: 'Admin Librarian', email: 'admin@library.com', password: 'admin123', issuedBooks: [] }
];

let transactions = [];
let fines = [];
let currentUser = null;
let isLibrarian = false;

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Authentication Functions
function loginAsLibrarian() {
    const userId = document.getElementById('userId').value.trim();
    const password = document.getElementById('password').value;
    
    if (userId === 'LIB001' && password === 'admin123') {
        currentUser = students.find(s => s.id === userId);
        isLibrarian = true;
        showPage('librarianPage');
        showMessage('🎉 Welcome Librarian!', 'success');
        clearLoginForm();
    } else {
        showMessage('❌ Invalid librarian credentials!', 'error');
    }
}

function loginAsStudent() {
    const userId = document.getElementById('userId').value.trim();
    const password = document.getElementById('password').value;
    
    const student = students.find(s => s.id === userId && s.password === password && s.id !== 'LIB001');
    
    if (student) {
        currentUser = student;
        isLibrarian = false;
        document.getElementById('studentName').textContent = `Welcome ${student.name}!`;
        showPage('studentPage');
        showMessage(`🎉 Welcome ${student.name}!`, 'success');
        clearLoginForm();
    } else {
        showMessage('❌ Invalid student credentials!', 'error');
    }
}

function logout() {
    currentUser = null;
    isLibrarian = false;
    showPage('loginPage');
    clearLoginForm();
}

function clearLoginForm() {
    document.getElementById('userId').value = '';
    document.getElementById('password').value = '';
}

// Modal Functions
function showModal(content) {
    document.getElementById('modalBody').innerHTML = content;
    document.getElementById('modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function showTableModal(content) {
    document.getElementById('tableModalBody').innerHTML = content;
    document.getElementById('tableModal').style.display = 'block';
}

function closeTableModal() {
    document.getElementById('tableModal').style.display = 'none';
}

// Book Management Functions
function showAddBookModal() {
    const content = `
        <h2>📚 Add New Book</h2>
        <div class="form-group">
            <label>📖 ISBN</label>
            <input type="text" id="bookIsbn" placeholder="Enter ISBN">
        </div>
        <div class="form-group">
            <label>📚 Title</label>
            <input type="text" id="bookTitle" placeholder="Enter book title">
        </div>
        <div class="form-group">
            <label>✍️ Author</label>
            <input type="text" id="bookAuthor" placeholder="Enter author name">
        </div>
        <div class="form-group">
            <label>📂 Category</label>
            <input type="text" id="bookCategory" placeholder="Enter category">
        </div>
        <button class="btn btn-librarian" onclick="addBook()">➕ Add Book</button>
    `;
    showModal(content);
}

function addBook() {
    const isbn = document.getElementById('bookIsbn').value;
    const title = document.getElementById('bookTitle').value;
    const author = document.getElementById('bookAuthor').value;
    const category = document.getElementById('bookCategory').value;
    
    if (isbn && title && author && category) {
        books.push({ isbn, title, author, category, available: true });
        showMessage('📚 Book added successfully!', 'success');
        closeModal();
    } else {
        showMessage('❌ Please fill all fields!', 'error');
    }
}

function showUpdateBookModal() {
    const content = `
        <h2>✏️ Update Book</h2>
        <div class="form-group">
            <label>📖 ISBN to Update</label>
            <input type="text" id="updateIsbn" placeholder="Enter ISBN">
        </div>
        <button class="btn btn-student" onclick="findBookToUpdate()">🔍 Find Book</button>
        <div id="updateForm"></div>
    `;
    showModal(content);
}

function findBookToUpdate() {
    const isbn = document.getElementById('updateIsbn').value;
    const book = books.find(b => b.isbn === isbn);
    
    if (book) {
        const updateForm = `
            <div class="form-group">
                <label>📚 Title</label>
                <input type="text" id="updateTitle" value="${book.title}">
            </div>
            <div class="form-group">
                <label>✍️ Author</label>
                <input type="text" id="updateAuthor" value="${book.author}">
            </div>
            <div class="form-group">
                <label>📂 Category</label>
                <input type="text" id="updateCategory" value="${book.category}">
            </div>
            <button class="btn btn-register" onclick="updateBook('${isbn}')">✏️ Update Book</button>
        `;
        document.getElementById('updateForm').innerHTML = updateForm;
    } else {
        showMessage('❌ Book not found!', 'error');
    }
}

function updateBook(isbn) {
    const book = books.find(b => b.isbn === isbn);
    if (book) {
        book.title = document.getElementById('updateTitle').value;
        book.author = document.getElementById('updateAuthor').value;
        book.category = document.getElementById('updateCategory').value;
        showMessage('✏️ Book updated successfully!', 'success');
        closeModal();
    }
}

function showDeleteBookModal() {
    const content = `
        <h2>🗑️ Delete Book</h2>
        <div class="form-group">
            <label>📖 ISBN to Delete</label>
            <input type="text" id="deleteIsbn" placeholder="Enter ISBN">
        </div>
        <button class="btn btn-logout" onclick="deleteBook()">🗑️ Delete Book</button>
    `;
    showModal(content);
}

function deleteBook() {
    const isbn = document.getElementById('deleteIsbn').value;
    const index = books.findIndex(b => b.isbn === isbn);
    
    if (index !== -1) {
        books.splice(index, 1);
        showMessage('🗑️ Book deleted successfully!', 'success');
        closeModal();
    } else {
        showMessage('❌ Book not found!', 'error');
    }
}

// Search Functions
function showSearchModal() {
    const content = `
        <h2>🔍 Search Books</h2>
        <div class="form-group">
            <label>Search Query</label>
            <input type="text" id="searchQuery" placeholder="Enter title, author, or category">
        </div>
        <button class="btn btn-student" onclick="searchBooks()">🔍 Search</button>
        <div id="searchResults"></div>
    `;
    showModal(content);
}

function searchBooks() {
    const query = document.getElementById('searchQuery').value.toLowerCase();
    const results = books.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
    );
    
    if (results.length > 0) {
        let tableHTML = `
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>📖 ISBN</th>
                            <th>📚 Title</th>
                            <th>✍️ Author</th>
                            <th>📂 Category</th>
                            <th>✅ Available</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        results.forEach(book => {
            tableHTML += `
                <tr>
                    <td>${book.isbn}</td>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.category}</td>
                    <td>${book.available ? '✅ Yes' : '❌ No'}</td>
                </tr>
            `;
        });
        
        tableHTML += '</tbody></table></div>';
        document.getElementById('searchResults').innerHTML = tableHTML;
    } else {
        document.getElementById('searchResults').innerHTML = '<p>No books found!</p>';
    }
}

// Issue/Return Functions
function showIssueBookModal() {
    const content = `
        <h2>📤 Issue Book</h2>
        <div class="form-group">
            <label>📖 ISBN</label>
            <input type="text" id="issueIsbn" placeholder="Enter ISBN">
        </div>
        <div class="form-group">
            <label>👤 Student ID</label>
            <input type="text" id="issueStudentId" placeholder="Enter Student ID">
        </div>
        <button class="btn btn-student" onclick="issueBook()">📤 Issue Book</button>
    `;
    showModal(content);
}

function issueBook() {
    const isbn = document.getElementById('issueIsbn').value;
    const studentId = document.getElementById('issueStudentId').value;
    
    const book = books.find(b => b.isbn === isbn && b.available);
    const student = students.find(s => s.id === studentId);
    
    if (book && student) {
        book.available = false;
        student.issuedBooks.push(isbn);
        
        const transaction = {
            id: 'TXN' + Date.now(),
            studentId: studentId,
            isbn: isbn,
            issueDate: new Date().toLocaleDateString(),
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            status: 'ISSUED'
        };
        transactions.push(transaction);
        
        showMessage('📤 Book issued successfully!', 'success');
        closeModal();
    } else {
        showMessage('❌ Book not available or student not found!', 'error');
    }
}

function showReturnBookModal() {
    const content = `
        <h2>📥 Return Book</h2>
        <div class="form-group">
            <label>📖 ISBN</label>
            <input type="text" id="returnIsbn" placeholder="Enter ISBN">
        </div>
        <div class="form-group">
            <label>👤 Student ID</label>
            <input type="text" id="returnStudentId" placeholder="Enter Student ID">
        </div>
        <button class="btn btn-register" onclick="returnBook()">📥 Return Book</button>
    `;
    showModal(content);
}

function returnBook() {
    const isbn = document.getElementById('returnIsbn').value;
    const studentId = document.getElementById('returnStudentId').value;
    
    const book = books.find(b => b.isbn === isbn && !b.available);
    const student = students.find(s => s.id === studentId);
    const transaction = transactions.find(t => t.isbn === isbn && t.studentId === studentId && t.status === 'ISSUED');
    
    if (book && student && transaction) {
        book.available = true;
        student.issuedBooks = student.issuedBooks.filter(b => b !== isbn);
        transaction.status = 'RETURNED';
        transaction.returnDate = new Date().toLocaleDateString();
        
        showMessage('📥 Book returned successfully!', 'success');
        closeModal();
    } else {
        showMessage('❌ Invalid return request!', 'error');
    }
}

// Student Functions
function showStudentIssueModal() {
    const content = `
        <h2>📤 Issue Book</h2>
        <div class="form-group">
            <label>📖 ISBN</label>
            <input type="text" id="studentIssueIsbn" placeholder="Enter ISBN">
        </div>
        <button class="btn btn-student" onclick="studentIssueBook()">📤 Issue Book</button>
    `;
    showModal(content);
}

function studentIssueBook() {
    const isbn = document.getElementById('studentIssueIsbn').value;
    const book = books.find(b => b.isbn === isbn && b.available);
    
    if (book && currentUser) {
        book.available = false;
        currentUser.issuedBooks.push(isbn);
        
        const transaction = {
            id: 'TXN' + Date.now(),
            studentId: currentUser.id,
            isbn: isbn,
            issueDate: new Date().toLocaleDateString(),
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            status: 'ISSUED'
        };
        transactions.push(transaction);
        
        showMessage('📤 Book issued successfully!', 'success');
        closeModal();
    } else {
        showMessage('❌ Book not available!', 'error');
    }
}

// Display Functions
function showAllBooks() {
    displayBooksTable(books, '📖 All Books');
}

function showIssuedBooks() {
    const issuedBooks = books.filter(book => !book.available);
    displayBooksTable(issuedBooks, '📋 Issued Books');
}

function showAvailableBooks() {
    const availableBooks = books.filter(book => book.available);
    displayBooksTable(availableBooks, '📚 Available Books');
}

function showMyBooks() {
    const myBooks = books.filter(book => currentUser.issuedBooks.includes(book.isbn));
    displayBooksTable(myBooks, '📚 My Issued Books');
}

function displayBooksTable(bookList, title) {
    let tableHTML = `
        <h2>${title}</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>📖 ISBN</th>
                        <th>📚 Title</th>
                        <th>✍️ Author</th>
                        <th>📂 Category</th>
                        <th>✅ Available</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    bookList.forEach(book => {
        tableHTML += `
            <tr>
                <td>${book.isbn}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.category}</td>
                <td>${book.available ? '✅ Yes' : '❌ No'}</td>
            </tr>
        `;
    });
    
    tableHTML += '</tbody></table></div>';
    showTableModal(tableHTML);
}

function showMyHistory() {
    const myTransactions = transactions.filter(t => t.studentId === currentUser.id);
    let tableHTML = `
        <h2>📋 My Transaction History</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>🆔 Transaction ID</th>
                        <th>📖 ISBN</th>
                        <th>📅 Issue Date</th>
                        <th>📅 Due Date</th>
                        <th>✅ Status</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    myTransactions.forEach(transaction => {
        tableHTML += `
            <tr>
                <td>${transaction.id}</td>
                <td>${transaction.isbn}</td>
                <td>${transaction.issueDate}</td>
                <td>${transaction.dueDate}</td>
                <td>${transaction.status === 'RETURNED' ? '✅ ' + transaction.status : '📤 ' + transaction.status}</td>
            </tr>
        `;
    });
    
    tableHTML += '</tbody></table></div>';
    showTableModal(tableHTML);
}

function showOverdueBooks() {
    const overdueTransactions = transactions.filter(t => {
        const dueDate = new Date(t.dueDate);
        const today = new Date();
        return t.status === 'ISSUED' && today > dueDate;
    });
    
    let tableHTML = `
        <h2>⚠️ Overdue Books</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>🆔 Transaction ID</th>
                        <th>👤 Student ID</th>
                        <th>📖 ISBN</th>
                        <th>📅 Due Date</th>
                        <th>⚠️ Status</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    overdueTransactions.forEach(transaction => {
        tableHTML += `
            <tr>
                <td>${transaction.id}</td>
                <td>${transaction.studentId}</td>
                <td>${transaction.isbn}</td>
                <td>${transaction.dueDate}</td>
                <td>⚠️ OVERDUE</td>
            </tr>
        `;
    });
    
    tableHTML += '</tbody></table></div>';
    showTableModal(tableHTML);
}

function showUnpaidFines() {
    let tableHTML = `
        <h2>💰 Unpaid Fines</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>🆔 Fine ID</th>
                        <th>👤 Student ID</th>
                        <th>📖 ISBN</th>
                        <th>💰 Amount</th>
                        <th>📅 Days Overdue</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    fines.forEach(fine => {
        tableHTML += `
            <tr>
                <td>${fine.id}</td>
                <td>${fine.studentId}</td>
                <td>${fine.isbn}</td>
                <td>💰 $${fine.amount}</td>
                <td>📅 ${fine.days}</td>
            </tr>
        `;
    });
    
    tableHTML += '</tbody></table></div>';
    showTableModal(tableHTML);
}

// Utility Functions
function showRegisterModal() {
    const content = `
        <h2>📝 Register New Student</h2>
        <div class="form-group">
            <label>👤 Student ID</label>
            <input type="text" id="regStudentId" placeholder="Enter Student ID">
        </div>
        <div class="form-group">
            <label>👨🎓 Name</label>
            <input type="text" id="regName" placeholder="Enter Full Name">
        </div>
        <div class="form-group">
            <label>📧 Email</label>
            <input type="email" id="regEmail" placeholder="Enter Email">
        </div>
        <div class="form-group">
            <label>🔐 Password</label>
            <input type="password" id="regPassword" placeholder="Enter Password">
        </div>
        <button class="btn btn-register" onclick="registerStudent()">✅ Register</button>
    `;
    showModal(content);
}

function registerStudent() {
    const id = document.getElementById('regStudentId').value;
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    
    if (id && name && email && password) {
        students.push({ id, name, email, password, issuedBooks: [] });
        showMessage('🎉 Student registered successfully!', 'success');
        closeModal();
    } else {
        showMessage('❌ Please fill all fields!', 'error');
    }
}

function createBackup() {
    const backupData = {
        books: books,
        students: students,
        transactions: transactions,
        fines: fines,
        timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(backupData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'library_backup_' + new Date().toISOString().split('T')[0] + '.json';
    link.click();
    
    showMessage('💾 Backup created successfully!', 'success');
}

function showReports() {
    const totalBooks = books.length;
    const availableBooks = books.filter(b => b.available).length;
    const issuedBooks = books.filter(b => !b.available).length;
    const totalStudents = students.length - 1; // Exclude librarian
    const overdueBooks = transactions.filter(t => {
        const dueDate = new Date(t.dueDate);
        const today = new Date();
        return t.status === 'ISSUED' && today > dueDate;
    }).length;
    
    const content = `
        <h2>📊 Library Statistics</h2>
        <div style="text-align: left; font-size: 1.1rem; line-height: 2;">
            <p>📚 <strong>Total Books:</strong> ${totalBooks}</p>
            <p>✅ <strong>Available Books:</strong> ${availableBooks}</p>
            <p>📤 <strong>Issued Books:</strong> ${issuedBooks}</p>
            <p>⚠️ <strong>Overdue Books:</strong> ${overdueBooks}</p>
            <p>👥 <strong>Total Students:</strong> ${totalStudents}</p>
            <p>💰 <strong>Unpaid Fines:</strong> ${fines.length}</p>
        </div>
    `;
    showModal(content);
}

function showMessage(message, type) {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Add to body
    document.body.appendChild(messageDiv);
    
    // Position it
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.right = '20px';
    messageDiv.style.zIndex = '9999';
    messageDiv.style.maxWidth = '300px';
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    const tableModal = document.getElementById('tableModal');
    
    if (event.target === modal) {
        closeModal();
    }
    if (event.target === tableModal) {
        closeTableModal();
    }
}