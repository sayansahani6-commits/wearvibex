# wearvibex storefront

A responsive static clothing-store demo built with HTML, CSS and JavaScript. It includes a searchable product grid, category filters, sorting, a local-storage shopping bag and a WhatsApp order form.

## Before taking orders

1. Replace the sample products, prices and Unsplash photos in `app.js` with your own catalogue and product images.
2. Set `STORE_WHATSAPP` near the top of `app.js` to your WhatsApp number in international format, digits only (India: `91` followed by your number).
3. Update the brand story, shipping threshold and store details in `index.html` and `app.js`.
4. The newsletter form is a visual placeholder; connect it to an email marketing service before collecting sign-ups.

This static demo has no inventory database, payment gateway or order-management backend. Orders are drafted in WhatsApp; confirm payment, stock and delivery directly with each customer.

## Preview locally

Open `index.html` in a browser. Product photos and web fonts load from external services and need an internet connection.

## Publish with GitHub Pages

1. Create a GitHub repository and add these files to its root.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
4. Wait for GitHub Pages to provide the public site URL.

GitHub Pages makes the site public; it does not automatically make it appear in Google search. For search indexing, verify the published site in Google Search Console and request indexing. A custom domain can make the shop easier to find and remember. Google indexing and ranking are not guaranteed and may take time.