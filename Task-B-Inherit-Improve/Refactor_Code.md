# Code Refactoring Demonstration

## Lead Creation Feature Refactor

## Objective

The purpose of this refactor is to improve code maintainability by separating API handling, business logic, and database operations.

---

# Before Refactoring

## Existing Code

### leadRoutes.js

```javascript
router.post("/leads", async (req, res) => {

  try {

    const {
      name,
      email,
      phone,
      company
    } = req.body;


    // Validation
    if (!email) {
      return res.status(400).json({
        message: "Email is required"
      });
    }


    // Database operation
    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      status: "New"
    });


    // Business logic
    console.log("New lead created");


    res.status(201).json(lead);


  } catch(error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});
```

---

# Problems in Previous Code

## 1. Route Contains Multiple Responsibilities

The route handles:

* Validation
* Business logic
* Database operations
* Error handling

This makes the code difficult to maintain.

---

## 2. Testing Difficulty

Individual parts cannot be tested easily because everything is tightly connected.

---

## 3. Poor Scalability

Adding features like:

* Lead assignment
* Notifications
* Activity tracking

would make the route unnecessarily large.

---

# After Refactoring

## New Backend Structure

```
backend

routes/
   leadRoutes.js

controllers/
   leadController.js

services/
   leadService.js

models/
   Lead.js
```

---

# 1. Route Layer

leadRoutes.js

```javascript
router.post(
  "/leads",
  leadController.createLead
);
```

Responsibility:

* Define API endpoint only

---

# 2. Controller Layer

### leadController.js

```javascript
import {
 createLead
} from "../services/leadService.js";


export const createLead = async(req,res)=>{

 try {

   const lead = await createLead(req.body);

   res.status(201).json(lead);

 }
 catch(error){

   res.status(500).json({
     message:error.message
   });

 }

};
```

Responsibility:

* Handle request
* Send response

---

# 3. Service Layer

### leadService.js

```javascript
import Lead from "../models/Lead.js";


export const createLead = async(data)=>{


 if(!data.email){

   throw new Error(
    "Email is required"
   );

 }


 const lead = await Lead.create({

   ...data,
   status:"New"

 });


 return lead;

};
```

Responsibility:

* Business rules
* Database operations

---

# Improvements After Refactor

 Before                   After                      
 Large route files        Clean architecture         
 Hard to test             Easy unit testing          
 Database mixed with API  Separate layers            
 Difficult scaling        Feature-friendly structure 

---

# Result

The refactored architecture provides:

 Better maintainability
 Easier testing
Cleaner code ownership
Safer future development
Easier addition of new features

This approach improves the existing system without requiring a complete rewrite.
