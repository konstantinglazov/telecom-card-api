# Telecom Cart API

Simple shopping cart API built with **NestJS**.
Supports cart initialization, adding/updating/removing items, and clearing the cart.

---

## Prerequisites

* Node.js 18+
* pnpm (preferred package manager)
* Postman (optional, for manual testing)

---

## Install

```bash
pnpm install
```

---

## Run the app

```bash
pnpm run start:dev
```

App runs by default on:

```
http://localhost:3000
```

---

## Run tests

### Unit tests

```bash
pnpm run test
```

### End-to-end tests

```bash
pnpm run test:e2e
```

If you see any Jest timeout warnings, you can run:

```bash
pnpm run test:e2e -- --detectOpenHandles
```

---

## API Endpoints

All endpoints are prefixed with `/api/v1/cart`.

### Initialize Cart

```
POST http://localhost:3000/api/v1/cart/init
Content-Type: application/json

{
  "customerId": "CUST-12345"
}
```

Response will include a `sessionToken`.

---

### Get Cart

```
GET http://localhost:3000/api/v1/cart
x-session-token: YOUR_SESSION_TOKEN_HERE
```

---

### Add Item to Cart

```
POST http://localhost:3000/api/v1/cart/items
Content-Type: application/json
x-session-token: YOUR_SESSION_TOKEN_HERE

{
  "productId": "PROD-IPHONE15",
  "productName": "iPhone 15 Pro 256GB",
  "quantity": 1,
  "price": 1199.00,
  "type": "device"
}
```

---

### Update Item

```
PATCH http://localhost:3000/api/v1/cart/items/item_001
Content-Type: application/json
x-session-token: YOUR_SESSION_TOKEN_HERE

{
  "quantity": 2
}
```

---

### Remove Item

```
DELETE http://localhost:3000/api/v1/cart/items/item_001
x-session-token: YOUR_SESSION_TOKEN_HERE
```

---

### Clear Cart

```
DELETE http://localhost:3000/api/v1/cart
x-session-token: YOUR_SESSION_TOKEN_HERE
```

---

## Testing with Postman

1. Open Postman and create a new collection called **Telecom Cart API**.
2. Set a variable called `baseUrl` with value:

   ```
   http://localhost:3000/api/v1
   ```
3. Create the first request:

   ```
   POST {{baseUrl}}/cart/init
   ```

   Body:

   ```json
   {
     "customerId": "CUST-12345"
   }
   ```
4. Save the response token from `sessionToken` and use it in the header for next requests:

   ```
   x-session-token: <paste token here>
   ```
5. Then you can test:

   * Add items
   * Get cart
   * Update items
   * Remove items
   * Clear cart

---

## Notes

* `uuid@9` is used for session token generation (older versions of Jest don’t support v13+).
* To lint and fix code formatting, run:

  ```bash
  pnpm run lint --fix
  ```
* If e2e tests fail due to `404`, check that `AppModule` imports `CartModule`.

---

**Author:** Konstantin Glazov
**Stack:** NestJS · TypeScript · pnpm
