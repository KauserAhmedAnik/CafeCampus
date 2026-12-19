# Café Campus

## Role-based login structure

The login entry page is `login.html`. It lets the user choose one of three portals:

- `customer-login.html` — SEU student/customer login.
- `staff-login.html` — cafeteria staff login.
- `cook-login.html` — kitchen/cook login.

After the demo login:
- Customers are sent to `index.html`.
- Staff are sent to `staff-dashboard.html`.
- Cooks are sent to `cook-dashboard.html`.

All three roles use the shared login styles in `css/login.css` and shared JavaScript in `js/main.js`.

## Important prototype limitation

This is still a frontend-only demonstration. The forms validate email format and require a non-empty password, but they do not authenticate real accounts or verify staff/cook permissions. `sessionStorage` is client-side and can be changed by a visitor. Real role-based authentication requires a backend, a database of accounts, password hashing, and server-side authorization on every protected page.

The staff and cook dashboard pages are starter placeholders. Their order-management and kitchen-queue features still need to be developed.
