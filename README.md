# Tale Agency — EURO B2B Wholesale

Smart Confectionery Wholesale Ordering System for Tale Agency, Tara Complex, Kausadi. Built using HTML, CSS, JavaScript, Node.js, Express and SQLite.

## Requirements
- Node.js and npm installed
- VS Code (recommended)

## Run the project
1. Extract this folder.
2. Open the folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm start`.
6. Open `http://localhost:3000` in your browser.

The SQLite database file `wholesale.db` is created automatically when the server starts. Sample products are inserted on the first run.

## Features
- EURO-style confectionery catalogue with six generated sample product pack images
- Shop details: Tale Agency, Tara Complex, Kausadi
- Product listing and search
- Shopping cart and quantity adjustment
- Wholesale order submission
- Admin product CRUD (Create, Read, Update, Delete)
- View submitted orders
- SQLite database persistence

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Read products |
| POST | /api/products | Create product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| POST | /api/orders | Create order |
| GET | /api/orders | Read orders |

## GitHub upload
Run these commands in the project folder:
```
git init
git add .
git commit -m "Initial EURO B2B Wholesale project"
```
Create a new empty repository on GitHub, then copy its HTTPS URL and run:
```
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## Important academic/demo note
This is a college demonstration prototype. The EURO package images are AI-generated concept visuals, not verified photographs of actual manufactured EURO products. Product names, stock and prices are sample catalogue entries; confirm actual products, pack sizes, prices and availability before displaying them to customers. The current admin panel is not protected by owner login, so it is not safe to publish publicly or use for real customer orders until authentication, HTTPS, input validation, backups and privacy protections are added.


## Owner access and security
- Customer website: `http://localhost:3000`
- Private owner sign-in: `http://localhost:3000/owner-login`
- Owner username (local demo): `Sanskruti Tale`
- Owner password (local demo): `sans@1234`
- Product create/update/delete APIs and order-list API require an authenticated owner session. Customer pages do not show an Admin link.
- The default credentials are for local demonstration only. Before putting the website online, change the owner password hash and salt using `OWNER_PASSWORD_HASH` and `OWNER_PASSWORD_SALT` environment variables, set `OWNER_USERNAME`, use HTTPS, and review deployment security. Sessions are held in memory and are cleared when the server restarts.
