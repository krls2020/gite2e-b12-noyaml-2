# Bakery with a menu and a counter

- `web/` shows the page.
- `api/` serves the menu. Only the web's server reads it, at `API_URL`.
- `counter/` counts visits. The visitor's browser calls it, at `COUNTER_URL`.
