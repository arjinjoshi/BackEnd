`JEST` => It is used to test anything that is created using js 

And when we want to test express server via jest we also need another package `supertest` along with `jest` package 

`npm i jest supertest`

Now we create a folder named `test` under src folder and inside that we'll create `_app.test.js` where we gonna write all logic related to different testcase

Now we also have another package `express-validator` to validate different things passed from body like email, password, username 
`npm i express-validator`

Afterthat we'll create `middlewares` folder inside which we'll describe create a file    `validation.middleware.js`