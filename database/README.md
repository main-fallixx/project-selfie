# Live data and media

This folder describes the data owned by the live server. It is **not** a local database and must never contain production passwords or copied customer data.

## Folders

- `photos/` — a manifest of gallery and product-photo paths held on the live server.
- `logos/` — a manifest of client-logo paths held on the live server.
- `videos/` — a manifest of video paths held on the live server.
- `content/` — seed data and field definitions for editable site content.
- `schema.sql` — the MySQL schema to apply in the hosting control panel.

The files themselves are uploaded through the live backend to its `uploads/` directory (or a configured object-storage service). The frontend only receives their public URLs from the API.

## Live setup

1. Create the MySQL database and run `schema.sql` in the hosting control panel.
2. Copy `backend/config/local.php.example` to the server-only `local.php` file and add real credentials.
3. Deploy `backend/` to the PHP host with `backend/uploads/{products,gallery,blog,logos,videos}` writable by PHP.
4. Set `VITE_API_BASE_URL` for the frontend to the deployed API URL, for example `https://api.example.com/api`.

No browser local storage should be treated as published content; only successful API writes change the live website.
