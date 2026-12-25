# FA26 BCS B Lab Final - Tesla Vehicles

**Student:** Hussnain Ali

**Registration number:** SP24-BCS-156

**Personal values:** N = 56, P = 9, S = 4, L = 4

## Project

This is the Express, EJS and MongoDB implementation of the Assignment 2 Tesla Vehicles storefront. It preserves the original Bootstrap layout, colours, hero image, vehicle images, navigation and footer.

## Required environment variables

Copy `.env.example` to `.env` and set:

- `MONGO_URI` - MongoDB connection string
- `PORT` - optional server port (default 3000)
- `ADMIN_PASSWORD` - password for the admin panel
- `SESSION_SECRET` - secret used to sign the session cookie

## How to run

```powershell
cd final
npm install
npm run seed
npm start
```

Open `http://localhost:3000`.

## Application routes

- `GET /` - lists products with database search, category, sorting and pagination
- `GET /products/:id` - shows one product
- `GET /admin/login` - admin login form
- `POST /admin/login` - validates the admin password
- `POST /admin/logout` - destroys the admin session
- `GET /admin/products` - protected admin product table
- `GET /admin/products/new` - protected add-product form
- `POST /admin/products` - creates a product
- `GET /admin/products/:id/edit` - protected edit-product form
- `POST /admin/products/:id` - updates a product
- `POST /admin/products/:id/delete` - deletes a product
- Unknown URLs and server errors use styled 404 and 500 pages

## Files created or modified

`app.js`, `package.json`, `package-lock.json`, `seed.js`, `.env.example`, `.gitignore`, `README.md`, `public/css/styles.css`, `public/images/`, `models/Product.js`, `routes/productRoutes.js`, `routes/adminRoutes.js`, `middleware/requireAdmin.js`, every file under `views/`, and `SP24-BCS-156-final.pdf`.

## AI tools used

- GitHub Copilot
