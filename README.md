# Node.js User Management

## Overview

This project provides a Node.js application with four RESTful API endpoints for user management: `/users/create`, `/users`, `/users/delete`, and `users/update/:id`. It uses SQLite for persistent storage, includes validation, error handling, and logging, and is designed for reusability and maintainability.

---

## Features

* **Create User**: Add new users with validation for full name, mobile number, PAN number, and manager assignment.
* **Get Users**: Retrieve all users, a specific user, or users under a manager.
* **Delete User**: Delete a user by ID or mobile number.
* **Update User**: Update user information (supports bulk manager updates and history preservation when manager changes).
* **Validation & Logging**: Centralized validation utilities and Winston-based logging.

---

## Database

SQLite database is used with the following schema:

```sql
-- Managers Table
CREATE TABLE IF NOT EXISTS managers (
  manager_id TEXT PRIMARY KEY,
  is_active INTEGER DEFAULT 1
);

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  user_id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  mob_num TEXT NOT NULL,
  pan_num TEXT NOT NULL,
  manager_id TEXT,
  is_active INTEGER DEFAULT 1,
  FOREIGN KEY(manager_id) REFERENCES managers(manager_id)
);
```

### Seed Data

Two managers are seeded for testing:

* `11111111-1111-4111-8111-111111111111`
* `22222222-2222-4222-8222-222222222222`

---

## Installation & Setup

1. Clone this repository and install dependencies:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm run start
   # or for development with auto reload
   npm run dev
   ```

3. The server will run on **[http://localhost:4000](http://localhost:4000)**.

---

## API Endpoints

### 1. Create User

**Endpoint:** `/users/create`
**Method:** POST
**Payload:**

```json
{
  "full_name": "John Doe",
  "mob_num": "+911234567890",
  "pan_num": "ABCDE1234F",
  "manager_id": "11111111-1111-4111-8111-111111111111"
}
```

**Validations:**

* `full_name` cannot be empty
* `mob_num` must be valid 10-digit number (normalize +91/0 prefix)
* `pan_num` must match format (e.g., ABCDE1234F)
* `manager_id` must exist and be active

**Response:**

```json
{
  "success": true,
  "message": "User created",
  "user_id": "<uuid>"
}
```

---

### 2. Get Users

**Endpoint:** `/users`
**Method:** GET
**Optional Payload:**

```json
{
  "user_id": "uuid-v4",
  "mob_num": "1234567890",
  "manager_id": "uuid-v4"
}
```

**Functionality:**

* No payload → returns all users
* With `user_id` or `mob_num` → returns specific user
* With `manager_id` → returns all users under that manager

**Response:**

```json
{
  "users": [ ... ]
}
```

---

### 3. Delete User

**Endpoint:** `users/delete`
**Method:** POST
**Payload:**

```json
{
  "user_id": "uuid-v4",
  "mob_num": "1234567890"
}
```

**Response:**

```json
{ "success": true, "message": "User deleted" }
```

Or error if not found.

---

### 4. Update User

**Endpoint:** `users/update`
**Method:** PUT
**Payload:**

```json
{
  "user_ids": ["uuid-v4", "uuid-v4"],
  "update_data": {
    "full_name": "Jane Doe",
    "mob_num": "0987654321",
    "pan_num": "FGHIJ6789K",
    "manager_id": "22222222-2222-4222-8222-222222222222"
  }
}
```

**Functionality:**

* Validates same as `users/create`
* Bulk updates allowed if only `manager_id` is updated
* If `manager_id` changes, old record is deactivated (`is_active=false`) and a new one created (preserves history)

**Response:**

```json
{ "success": true, "message": "Update operation completed" }
```

---

## Example Curl Commands

### Create User

```bash
curl -X POST http://localhost:4000/users/create\
  -H "Content-Type: application/json" \
  -d '{"full_name":"John Doe","mob_num":"+911234567890","pan_num":"ABCDE1234F","manager_id":"11111111-1111-4111-8111-111111111111"}'
```

### Get Users

```bash
curl -X POST http://localhost:4000/users -H "Content-Type: application/json" -d '{}'
```

### Delete User

```bash
curl -X POST http://localhost:4000/users/delete -H "Content-Type: application/json" -d '{"mob_num":"1234567890"}'
```

### Update User

```bash
curl -X POST http://localhost:4000/users/update -H "Content-Type: application/json" -d '{"user_ids":["<user-id>"],"update_data":{"full_name":"Jane Doe","mob_num":"0987654321"}}'
```

---

## Error Handling & Logging

* Invalid requests return clear error messages with HTTP 400.
* Not found returns HTTP 404.
* Server issues return HTTP 500.

---


1. Run server with `npm start`.
2. Use curl/Postman to hit endpoints.



