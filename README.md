# Product CRUD API

A RESTful API built with **Node.js** and **Express.js** for managing products. This project demonstrates the basic CRUD operations: Create, Read, Update, and Delete.

## Technologies Used

- Node.js
- Express.js
- Postman (for API testing)

## Features

- Create a new product.
- Retrieve all products.
- Retrieve a single product by ID.
- Update an existing product.
- Partially update a product.
- Delete a product.
- Return appropriate HTTP status codes and error messages when a product is not found.

## Product Data Structure

Each product contains the following properties:

| Property | Description |
|---|---|
| id | Unique product identifier |
| name | Product name |
| price | Product price |
| description | Product description |
| category | Product category |
| brand | Product brand |
| quantity | Available quantity |
| color | Product color |
| size | Product size |
| sku | Stock Keeping Unit |
| inStock | Product availability |

## Installation and Setup

1. Clone this repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate into the project folder:

   ```bash
   cd product-crud-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node server.js
   ```

   If you have Nodemon installed, you can also use:

   ```bash
   nodemon server.js
   ```

5. The server runs on:

   ```text
   http://localhost:3000
   ```

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get a product by ID |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Replace/update a product |
| PATCH | `/products/:id` | Partially update a product |
| DELETE | `/products/:id` | Delete a product |

## Example: Create a Product

**Method:** POST

**Endpoint:** `/products`

**Request Body:**

```json
{
  "name": "iPhone 15",
  "price": 1200000,
  "description": "Apple smartphone",
  "category": "Electronics",
  "brand": "Apple",
  "quantity": 10,
  "color": "Blue",
  "size": "Standard",
  "sku": "APL-IP15-003",
  "inStock": true
}
```

## Error Handling

The API returns a `404 Not Found` response when a requested product does not exist.

Example:

```json
{
  "message": "Product not found"
}
```

## Testing

The API endpoints were tested using **Postman** by sending HTTP requests and checking their responses.

## Data Storage

This project currently uses an in-memory JavaScript array to store product data. This means newly created or updated data will reset when the server restarts.

## Author

Backend Development Student – TS Academy

## Project Status

Completed: Basic Product CRUD API implementation.
