# PROJECT REPORT
## EURO B2B Wholesale – Smart Confectionery Wholesale Ordering System

> Expand each chapter with your own screenshots, diagrams, testing evidence and explanations to make a 10–20 page report. Replace all square-bracket placeholders with your actual details.

### Cover Page
**Project Title:** EURO B2B Wholesale – Smart Confectionery Wholesale Ordering System  
**Subject:** Web Application Development Lab  
**Submitted by:** [Your name]  
**Roll No.:** [Your roll number]  
**Class:** SY CSE [B/C]  
**College:** M.G.M.'s College of Engineering, Nanded  
**Subject In-Charge:** Ms. M. H. Khan  
**Academic Year:** 2026–27

### Certificate
This is to certify that [Student Name], student of SY CSE, has completed the project titled “EURO B2B Wholesale – Smart Confectionery Wholesale Ordering System” as part of the Web Application Development Lab.

### Acknowledgement
I sincerely thank our subject in-charge, Ms. M. H. Khan, for her guidance and support. I also thank the Department of Computer Science and Engineering and my classmates for their help during the development of this project.

### Abstract
EURO B2B Wholesale is a web-based confectionery wholesale ordering system designed to help shopkeepers view confectionery products and submit wholesale orders online. The frontend is developed using HTML, CSS and JavaScript. Node.js with Express is used for backend processing, while SQLite stores product and order information. The system demonstrates product management through CRUD operations and provides a simple shopping cart and order placement facility.

### 1. Introduction
Explain wholesale ordering, the need for a digital ordering system, and how this project helps shopkeepers browse products and submit orders.

### 2. Problem Statement
Traditional wholesale ordering may depend on calls, messages or manual records. This can make product discovery, quantity calculation and order tracking difficult. The project provides a simple online interface for these tasks.

### 3. Objectives
- To develop a user-friendly confectionery wholesale website.
- To display products and prices.
- To allow customers to add products to a cart.
- To accept wholesale order details.
- To store products and orders in a database.
- To implement Create, Read, Update and Delete operations.
- To use Git and GitHub for version control.

### 4. Scope
The prototype demonstrates product browsing, searching, cart management, order submission and basic admin product management. It can be extended with authentication, delivery tracking and online payment in future.

### 5. Software and Hardware Requirements
**Software:** Windows, VS Code, HTML, CSS, JavaScript, Node.js, Express, SQLite, web browser, Git and GitHub.  
**Hardware:** Laptop/desktop, keyboard, mouse and internet connection for GitHub.

### 6. Technology Description
**HTML:** Defines the structure of web pages.  
**CSS:** Controls layout, colours, spacing and responsive design.  
**JavaScript:** Adds interactivity, handles cart operations and communicates with the backend using fetch.  
**Node.js:** Runs JavaScript on the server.  
**Express.js:** Defines API routes and handles HTTP requests.  
**SQLite:** Stores product and order records in database tables.  
**Git:** Tracks changes in project source code.  
**GitHub:** Hosts the Git repository online.

### 7. System Architecture
Draw or insert this flow: Customer/Admin → HTML/CSS/JavaScript frontend → HTTP fetch/API request → Node.js + Express backend → SQLite database → response to frontend.

### 8. Modules
**Home module:** Displays the shop introduction.  
**Product module:** Reads products from SQLite and displays them.  
**Search module:** Filters products by name or category.  
**Cart module:** Adds products and changes quantities.  
**Order module:** Sends customer and cart details to the server.  
**Admin module:** Adds, edits and deletes products.  
**Database module:** Stores product and order records.

### 9. Database Design
**Products table:** id (primary key), name, category, price, stock, description.  
**Orders table:** id (primary key), customer_name, shop_name, phone, items, total, created_at.

### 10. CRUD Operations
**Create:** POST /api/products inserts a product.  
**Read:** GET /api/products retrieves all products.  
**Update:** PUT /api/products/:id changes product details.  
**Delete:** DELETE /api/products/:id removes a product.

### 11. Implementation
Explain the purpose of server.js, database.js, index.html, style.css and script.js. Add screenshots of the home page, product list, cart, order confirmation and admin panel.

### 12. Testing
Prepare a table with test case, input/action, expected result and actual result. Test loading products, searching, adding to cart, placing an order, adding a product, editing a product and deleting a product. Record only results you personally verified.

### 13. Advantages
- Easy product browsing.
- Faster order submission.
- Centralized product and order storage.
- Simple product management.
- Reduced dependence on handwritten order notes.

### 14. Limitations
- Prototype admin panel has no login protection.
- No online payment gateway.
- No delivery tracking.
- Requires the Node.js server to be running.

### 15. Future Enhancements
Add admin authentication, customer accounts, invoice generation, stock alerts, order status tracking, payment integration and deployment.

### 16. Conclusion
The project demonstrates the development of a full-stack web application using HTML, CSS, JavaScript, Node.js, Express and SQLite. It connects the frontend, backend and database and demonstrates CRUD operations for product management.

### References
- MDN Web Docs – https://developer.mozilla.org/
- Node.js Documentation – https://nodejs.org/docs/
- Express Documentation – https://expressjs.com/
- SQLite Documentation – https://www.sqlite.org/docs.html
- Git Documentation – https://git-scm.com/doc
