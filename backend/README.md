# Backend API

This PHP service is the only layer allowed to read or edit live database content and uploaded media.

Deploy this directory to a PHP/MySQL host. Configure credentials there with `config/local.php`; do not place credentials in frontend files or source control. The endpoint URLs are `api/products.php`, `api/gallery.php`, `api/blog.php`, `api/reviews.php`, `api/login.php`, and `api/upload.php`.

For uploads, create these writable server folders before deployment:

`uploads/products`, `uploads/gallery`, `uploads/blog`, `uploads/logos`, `uploads/videos`.

## XAMPP development

1. Copy `config/local.php.example` to `config/local.php` and keep the XAMPP defaults unless you changed MySQL credentials.
2. In phpMyAdmin, create `selfiepetti` and import `../database/schema.sql`.
3. Put this repository in your XAMPP `htdocs` directory (for example `F:\Xampp\htdocs\selfiepetti`) or create an Apache alias for it.
4. Create `frontend/.env.local` with `VITE_API_BASE_URL=http://localhost/selfiepetti/backend/api`.
5. Start Apache and MySQL in XAMPP, then run the React frontend. It will use `http://localhost:5173` and call the XAMPP PHP API.

Before opening the React app, confirm this URL does not return a 404 in your browser:

`http://localhost/selfiepetti/backend/api/login.php`

If it returns 404, make sure the `backend/api/login.php` file has been copied into the same XAMPP project folder and that Apache's document root is the `htdocs` folder on the F: drive.

The new `content_items` table powers the editable text, links and media collections in the admin panel. Re-import `database/schema.sql` before using the CMS.

For Hostinger, use a new `config/local.php` with the database name, user, password and frontend domain supplied in hPanel. Never upload the XAMPP file or commit either configuration file.
