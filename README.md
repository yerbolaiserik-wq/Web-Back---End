# Assignment 1 - Expenses API (Node.js, no frameworks)

A small JSON API built with the Node.js built-in `http` module. Data is stored in `data/expenses.json`.
- Github link: https://github.com/yerbolaiserik-wq/Web-Back---End.git


## Student

- Full name:  Aisyerik Yerbol 
- Group: SE-2536 
- Student ID: 254319
- Variant:  9 - Expenses (`/api/expenses`, filter by `category`) 

## Install and run

Requires Node.js 22 or newer. There are no dependencies.

```bash
npm install        
npm start          
npm run dev        
```

## Expense fields

| Field | Rule |
|---|---|
| `description` | required, non-empty string |
| `amount` | required, number greater than 0 |
| `category` | required, non-empty string |
| `date` | required, real date in `YYYY-MM-DD` format |

The server sets `id` (`crypto.randomUUID()`), `createdAt` and `updatedAt`. Any other field sent by the client is ignored.

## Endpoints

| Method | Path | Action | Success | Errors | Example |
|---|---|---|---|---|---|
| GET | `/` | API info | 200 | - | `curl http://localhost:3000/` |
| GET | `/api/expenses` | List expenses, optional `?category=` filter (case-insensitive) | 200 | - | `curl "http://localhost:3000/api/expenses?category=food"` |
| GET | `/api/expenses/:id` | Get one expense | 200 | 404 | `curl http://localhost:3000/api/expenses/<id>` |
| POST | `/api/expenses` | Create an expense | 201 + `Location` | 400 | `curl -X POST http://localhost:3000/api/expenses -H "Content-Type: application/json" -d '{"description":"Coffee","amount":3.5,"category":"food","date":"2026-12-15"}'` |
| PUT | `/api/expenses/:id` | Replace an expense (all fields required) | 200 | 400, 404 | `curl -X PUT http://localhost:3000/api/expenses/<id> -H "Content-Type: application/json" -d '{"description":"Tea","amount":2,"category":"food","date":"2026-12-15"}'` |
| PATCH | `/api/expenses/:id` | Update only the fields sent | 200 | 400, 404 | `curl -X PATCH http://localhost:3000/api/expenses/<id> -H "Content-Type: application/json" -d '{"amount":4}'` |
| DELETE | `/api/expenses/:id` | Delete an expense | 204, empty body | 404 | `curl -X DELETE http://localhost:3000/api/expenses/<id>` |

Other cases: an unknown path returns 404, a known path with an unsupported method returns 405 with an `Allow` header, and an unexpected error returns 500 with a generic message.

Response formats:

```json
{ "data": { "id": "...", "description": "Coffee", "amount": 3.5, "category": "food", "date": "2026-12-15", "createdAt": "...", "updatedAt": "..." } }
{ "count": 2, "data": [ ] }
{ "error": { "status": 400, "message": "Validation failed", "details": ["description is required"] } }
```

## Project structure

```
src/
  server.js     creates the server, request logger, top-level error handling
  router.js     matches method + path (with :id) to a handler
  handlers.js   one function per endpoint
  storage.js    readAll() / writeAll() with fs/promises
  validate.js   validation rules for expenses
  utils.js      sendJson(), sendError(), parseBody()
  config.js     port, paths and student info
data/expenses.json      sample data (6 records)
postman/assignment1.postman_collection.json
```

## Testing

Import `postman/assignment1.postman_collection.json` (Collection v2.1) into Postman and run the folder from top to bottom. It has the 7 endpoints and 4 error cases (invalid JSON, validation error, record not found, method not allowed). The `baseUrl` collection variable is `http://localhost:3000`.

## AI usage statement

I used Claude to explain the fundamentals of the node js, the concept and how to work with the Postman, and how to push to the github. It reviewed the code and server output on the browser and identified the flaws, gave examples.
