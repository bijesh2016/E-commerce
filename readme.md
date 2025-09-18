# Ecommerce API 
## Node Js (Backend)
  - Server side develop
  - nodejs, php, python, java, .net,
  - nodejs 
    - js or ts
    - v8
  - REPL (Read, Evaluate, Process, Loop)
  - Request listen => process => response send (Request - Response cycle)
  - Request 
    - Route listen  


                                        console.log()       // output
                                        console.log()
                        console.log()
    console.log()
    console.log()
    console.log()
    console.log()

  - packages (dependency) 
  - package.json
  - package-lock.json   (readonly)
  - node_modules/     (do not modify)

  - 1.0.0
  - upgrade.update.smallFixes


  - chat 1.0.0 => text based chat 
    - text based chat + keyboard => emoji 
    - 1.1.0
      - Title => Tittle => Title 
      - 1.1.4
    - 1.2.0
      - 1.2.1
      - 1.2.2
  - video call (primary chat usage)
    - 2.0.0
## Depenedency Management
- Package Install
- Uninstall package
- Use 
  ### 3 types 
    *a.* Dependency (only for the current project)
    *b.* Global Dependency (For any projects within your device)
      - http (Server create)
      - path, fs, events, crypto, 
    *c.* Dev Dependency (Only for the current project but in local machine)

  ## dependencies
    - `npm i/install <packageName> [-D, --save-dev, -g]`
    - `npm uninstall <packageName>`
  ## devDependencies

# Express Application 
## Server Architecture 
### Folder Structure 
  ```
    src/
      config/
        express.config.js
        db.config.js
      modules/
        auth/
          auth.controller.js
          ...
      services/
      utils/
      ...
    public/ 
    node_modules/
    index.js
    .gitignore
    .env
    .env.sample
    package.json
    package-lock.json
    readme.md
  ```
### REST API 
- Representational Stateless Transfer 
- 5 methods  (CRUD)
  - get, 
  - post
  - put
  - patch
  - delete
- Create 
  - post 
- Read 
  - get 
- Update 
  - put/patch
- Delete 
  - delete
### Response 
- Success
  ```json
    {
      data: <any>,
      message: "string",
      status: "string",
      options: object | null
    }
  ```
- Failed
  ```json
    {
      error: Object | null,
      message: "string",
      status: "string",
      options: object | null
    }
  ```
## Feature as a service
-

## Brand 
  - create 
  - update 
  - list 
  - Detail 
  - Delete 

  - brandRouter.post(/brand)  // create
  - brandRouter.get(/brand)  // list
  - brandRouter.get(/brand/:id)  // id based detail 
  - brandRouter.put(/brand/:id)  // id based update
  - brandRouter.delete(/brand/:id)  // id based delete 


  - Auth 
    - router
    - controller 
  - Banner/Slider Image
  - Brand Module 
    - router 
    - controller
  - Category 
  - User
  - Product
  - Cart 
  - Order 
  - Transaction 
  - Chat
  
  - Logistic 
  - Delivery
  - Rate and Review 
  - Blogs
  - Offers/coupons/vouchers
  - XP Points
  - Notification
  - Inventory
  - HR 
  - Payroll



## SMTP Email 
- queue
  - Application -> SMTP Server (QUEUE) -> Internet client 
  - e.g. 
    - nodeserver -> Gmail SMTP(100emails free) -> Authenticate -> Message Recevie -> Client 

  - config 
    - provider 
    - host 
    - port 
    - user 
    - password 
    - from address

## Database Operation 
* SQL 
  - postgres, mysql, mssql, oracle, sqlite, e.t.c
* NoSQL (Not Only SQL) 
  - mongodb, couchdb, cassandra, e.t.c,

- Programming stack => 
  - SQL - php => mysql/mariadb
  - SQL - nodejs => postgres,mariadb/mysql
  - SQL - .net => mssql 
  - SQL - java => oracle/mysql/mariadb/pgsql
  - NoSQL - nodejs => mongodb

## Mongodb Password
- Mydb Username: merndevelopersandesh
- Mydb Password: BgfOyog9MbERG8j5


### DB CRUD 
- Create
  - .insertOne(<valid json object>)
  - .insertMany([<Array of valid json object>])
- Read 
  - .find([{<filter>}, <projection>, <config>])
  - .findOne([{<filter>}, <projection>, <config>])
- Update
  - .updateOne(<filter>, {$set: {<updateBody>}})
  - .updateMany(<filter>, {$set: {<updateBody>}})
- Delete
  - .deleteOne(<filter>)
  - .deleteMany(<filter>)


## SQL 
  - ORM 
## NoSQL 
  - ODM 
  - table -> collection 
    - single row => Document

### Model 
  - Db table interaction
  - Model Name => 
    - Singular form of the table name 
    - Model key/attributes table columnName

### Ecommerce web application
- users, 
  ```
      name string
      email string [unique]
      password string 
      role UserRoles [default: 'customer']
      status Status [default: 'inactive']
      gender Gender
      address text
      phone string 
      dob date 
      image object
      // activation process
      activationToken string 
      isEmailVefified boolean [default: false]
      forgetPasswordToken string 
      expriyTokenTime datetime
      // report 
      createdAt datetime [default: 'now()']
      updatedAt datetime [default: 'now()']```
- categories, 
  ```_id ObjectId [primary key]
      title string
      slug string [unique]
      parentId ObjectId
      image string 
      status Status [default: 'inactive']
      createdBy ObjectId
      updatedBy ObjectId
      createdAt datetime [default: 'now()']
      updatedAt datetime [default: 'now()']```
- products
- brands 
- banners/slider
- cart/orderDetail
- order
- transaction
- chat/messages


- `SQL: SELECT * FROM table WHERE condition`


# Compare 
  ## Brand Data 
  - name, slug, image, status, _id, createdAt, updatedAt, createdBy, updatedBy 
  ## Category Data 
  - name, slug, parentId, image, status, _id, createdAt, updatedAt, createdBy, updatedBy 
  ## Products
  - name, images, slug, price, discount, after_discount, detail, category, brand, featured, seller, attributes, status, _id, createdAt, updatedAt, createdBy, updatedBy 

## Add to Cart process
- Product Page => Quantity set 
- Add to Cart button (In db)
  - Login status 
    - fail => Login request 
    - loggedIn => 
      - Add to cart success
        - existing => 
          - true => quantity add 
          - false => New item entry in cart 
- From cart View 
  - Update the quantity 
    - by 1 + - 
  - Remove from Cart 
    - whole list

## Checkout Process 
  - CartItems 
  - Proceed to checkout 


- Cart (order Details)
  - buyer, order, product, quantity, price, deliveryCharge, subtotal, status (pending, verified, process, complete), 
- Order (checkout)
  - buyer, code, orderDetails, subtotal, tax, serviceCharge, discount, total, status(pending, verified, cancelled, process, completed), isPaid, 
- transactions 
  - order, amount, methods(cash, online, ), referenceid, response, 
