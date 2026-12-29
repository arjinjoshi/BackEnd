used express, mongoose, dotenv as before 

and used production level folder structure like `routes` and `controller` to handle apis and `app.use("/api/auth", authRoutes);` using this middleware on app.js because we have used router 

`    const router = express.Router();`
`router.post("/register", authController.registerUser(req, res) )` in 
auth.routes.js inside routes folder


Now also we are using jsonwebtoken for authentication so installing it 
`npm i jsonwebtoken`


Now to use cookies in express server we need another package `cookie-parser`
`npm i cookie-parser`