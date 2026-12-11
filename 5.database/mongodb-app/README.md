# MongoDB CRUD – Node.js and Express

## 1. Initialize the Project
- `npm init` – Initialize the Node.js project manually.
- `npm init -y` – Automatically initialize the project with default settings.

## 2. Create `db.js`
- Create a `db.js` file to connect the application with MongoDB.
- Use `mongoose.connect()` to establish the database connection.

## 3. Create `index.js`
- Create `index.js` to start the Express server.
- Import Express, database connection and user routes.
- Use `app.listen()` to start the server.

## 4. Create a Model – `User.js`
- Create a model inside the `models` folder.
- Define the schema using `mongoose.Schema()`.
- Define fields such as `name` and `email`.
- Export the model using `mongoose.model()`.

## 5. Use Middleware
- Without middleware, Express does not automatically understand incoming JSON request data.
- Use `express.json()` middleware to parse JSON data.
- Access the received data using `req.body`.

```js
app.use(express.json());
```

## 6. Create User Routes – `users.js`
- Create a `users.js` file inside the `routes` folder.
- Import Express Router and the User model.
- Define the POST route to receive user details.
- Export the router using `module.exports`.

## 7. Receive Data from Postman
- Send JSON data from Postman using the POST method.
- The data is received through `req.body`.
- Middleware helps Express read incoming JSON data.

Example:

```json
{
    "name": "Soundarya",
    "email": "soundarya@gmail.com"
}
```

## 8. Store Data in MongoDB
- Receiving data from Postman does not automatically store it in MongoDB.
- Create a new document using the User model.
- Use `user.save()` to store the document in MongoDB.
- Store the result in a variable called `saved`.
- Send the saved document as a response.

```js
const user = new User(req.body);
const saved = await user.save();
res.status(201).json(saved);
```

## 9. Request Flow

When the URL is `http://localhost:3000/api/users`:

1. Postman sends the POST request.
2. Request first reaches `index.js`.
3. `express.json()` middleware parses the JSON data.
4. `app.use("/api/users", userRouters)` redirects the request to `users.js`.
5. The POST route function gets executed.
6. `req.body` receives the user data.
7. `new User(req.body)` creates a document.
8. `user.save()` stores the document in MongoDB.
9. `res.status(201).json(saved)` sends the saved data back to Postman.


