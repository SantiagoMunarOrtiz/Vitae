# Security Improvement Plan: MercadoPago Integration

## Current Security Status
**Critical Severity**: The current implementation is vulnerable to **Price Manipulation**.
- **Issue**: The API endpoint `pages/api/mercadopago.js` blindly trusts the product price sent from the client-side (frontend).
- **Risk**: A malicious user can intercept the network request and modify the `price` field to pay significantly less (e.g., $1) for any product.
- **Location**: `pages/api/mercadopago.js`

## Proposed Solution
We will implement **Server-Side Price Validation**. The backend will only trust the *Product ID* and *Quantity* from the client, and will fetch the actual *Price* directly from the database (Sanity) before talking to MercadoPago.

### Implementation Steps

1.  **Refactor `pages/api/mercadopago.js`**
    -   Receive `cartItems` from the request.
    -   Extract all product `_id`s from the cart items.
    -   Query Sanity using `serverClient` to fetch the authoritative `price`, `name`, and `image` for these IDs.
    -   Reconstruct the purchase order items:
        -   **Price**: Use the value from Sanity (Assumed to be in COP).
        -   **Name**: Use the value from Sanity.
        -   **Quantity**: Use the value from the client request (validate it's a positive number).
        -   **Size**: Use the value from the client request.
        -   **Currency**: Explicitly set `currency_id: 'COP'`.
    -   Calculate the `totalPrice` using the secure server-side data.
    -   Create the Sanity Order document with these verified details.
    -   Create the MercadoPago preference with these verified details.

2.  **Verify `pages/api/notificacion.js`**
    -   The current webhook signature verification looks correct.
    -   Ensure `MERCADOPAGO_WEBHOOK_SECRET` is correctly set in the environment variables to ensure the signature check works.

### Pseudo-code for secure `mercadopago.js`

```javascript
// 1. Get IDs from client
const ids = cartItems.map(item => item._id);

// 2. Fetch reliable data from Sanity
const query = `*[_type == "product" && _id in $ids] {
  _id,
  name,
  price,
  "image": image[0].asset._ref
}`;
const products = await serverClient.fetch(query, { ids });

// 3. Match client items with server items to build secure order
const secureItems = cartItems.map(cartItem => {
  const serverProduct = products.find(p => p._id === cartItem._id);
  
  if (!serverProduct) {
    throw new Error(`Product ${cartItem._id} not found`);
  }

  return {
    title: serverProduct.name, // Secure Name
    unit_price: serverProduct.price, // Secure Price
    quantity: cartItem.quantity, // User Input
    id: serverProduct._id,
    currency_id: 'COP',
    // ... other fields
  };
});
```
