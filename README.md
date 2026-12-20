# Assignment 2 — Personal Portfolio Management System

**Name and group**  
Abylay Altynbassov, SE-2514

## Objective

Build a REST API with Node.js and Express to create, read, update and delete profiles and their skills. The project separates routes, controllers, data storage and validation.

## 1. Project setup

I created the project with `npm init -y` and installed Express with `npm install express`. I added `node_modules/` to `.gitignore` because npm can reinstall the dependencies.

<img width="1917" height="967" alt="Screenshot 2026-12-18 142904" src="https://github.com/user-attachments/assets/dea7e9cd-4bf8-4b80-b5da-0bb5678c30a7" />


## 2. Express server

In `app.js`, I registered `express.json()` before the routes so controllers can read JSON from `req.body`. The server listens on port 3000. After the routes, a fallback returns JSON for unknown URLs. The centralized error handler returns JSON for errors such as malformed requests and unexpected server failures.

Run these commands from the project folder.

```bash
npm install
node app.js
```

<img width="1917" height="752" alt="Screenshot 2026-12-18 143008" src="https://github.com/user-attachments/assets/42424aa6-16bc-4719-93ba-a047dec95d4d" />


## 3. Model

`models/profileModel.js` stores profiles in an array and assigns IDs. Each profile has its own skills array. The model looks up and changes the stored data. Restarting the server clears the data.

![Profile model and ID lookup](screenshots/Screenshot%202026-12-18%20143106.png)

![Skill lookup in the model](screenshots/Screenshot%202026-12-18%20143139.png)

## 4. Controller

`controllers/profileController.js` reads IDs from `req.params` and submitted fields from `req.body`. It calls the model and sends the result as JSON with the appropriate HTTP status.

![Profile controller](screenshots/Screenshot%202026-12-18%20143258.png)

## 5. Validation middleware

`middleware/validation.js` checks the required profile fields, basic email format and skill name before POST and PUT requests reach the controller. Invalid input gets `400 Bad Request`. Valid input continues through `next()`.

![Validation middleware](screenshots/Screenshot%202026-12-18%20143325.png)

## 6. Modular routing

`routes/profileRoutes.js` uses `express.Router()` to connect each HTTP method and path to its controller. `app.js` mounts the router at `/api/profiles`.

![Modular profile and skill routes](screenshots/Screenshot%202026-12-18%20143346.png)

## API endpoints

Base URL is `http://localhost:3000`. Replace `:id` and `:skillId` with the IDs returned when creating records. In Postman, use **Body → raw → JSON** for POST and PUT. Profile requests require `name`, `email`, `professionalTitle` and `biography`. Skill requests require `name`.

| Method | Endpoint | Successful response |
|---|---|---|
| POST | `/api/profiles` | `201` Created profile |
| GET | `/api/profiles` | `200` List of profiles |
| GET | `/api/profiles/:id` | `200` One profile |
| PUT | `/api/profiles/:id` | `200` Updated profile |
| DELETE | `/api/profiles/:id` | `200` Deletion message |
| POST | `/api/profiles/:id/skills` | `201` Created skill |
| GET | `/api/profiles/:id/skills` | `200` List of skills |
| GET | `/api/profiles/:id/skills/:skillId` | `200` One skill |
| PUT | `/api/profiles/:id/skills/:skillId` | `200` Updated skill |
| DELETE | `/api/profiles/:id/skills/:skillId` | `200` Deletion message |

## 7. Postman testing

### Create a profile

POST returned `201 Created` and assigned the profile ID `1`.

![Create profile in Postman](screenshots/Screenshot%202026-12-18%20143944.webp)

### List profiles

GET returned `200 OK` with an array containing the new profile.

![List profiles in Postman](screenshots/Screenshot%202026-12-18%20144105.webp)

### Get one profile

GET by ID returned `200 OK` with profile `1`.

![Get one profile in Postman](screenshots/Screenshot%202026-12-18%20144338.png)

### Update the profile

PUT returned `200 OK`. The professional title changed to Java Backend Developer and the profile kept the same ID.

![Update profile in Postman](screenshots/Screenshot%202026-12-18%20144436.png)

### Add a skill

POST returned `201 Created` and added Java with ID `2`.

![Add skill in Postman](screenshots/Screenshot%202026-12-18%20144559.webp)

### List skills

GET returned `200 OK` with an array containing Java.

![List skills in Postman](screenshots/Screenshot%202026-12-18%20144714.webp)

### Get one skill

GET by skill ID returned `200 OK` with the Java skill.

![Get one skill in Postman](screenshots/Screenshot%202026-12-18%20144753.webp)

### Update the skill

PUT returned `200 OK` and changed the skill name from Java to Spring Boot.

![Update skill in Postman](screenshots/Screenshot%202026-12-18%20144910.webp)

### Reject missing profile fields

Sending only `name` returned `400 Bad Request` with `All profile fields are required`.

![Missing profile fields in Postman](screenshots/Screenshot%202026-12-18%20150511.webp)

### Reject an invalid email

An update with an invalid email returned `400 Bad Request` with `Invalid email`.

![Invalid email in Postman](screenshots/Screenshot%202026-12-18%20150555.webp)

### Reject an empty skill name

An empty skill name returned `400 Bad Request` with `Skill name is required`.

![Empty skill name in Postman](screenshots/Screenshot%202026-12-18%20150625.webp)

### Reject malformed JSON

A request body missing its closing brace returned `400 Bad Request` with `Invalid JSON`.

![Malformed JSON in Postman](screenshots/Screenshot%202026-12-18%20150654.webp)

### Handle an unknown route

GET `/api/unknown` returned `404 Not Found` with `Route not found`.

![Unknown route in Postman](screenshots/Screenshot%202026-12-18%20150722.webp)

### Delete the skill

DELETE returned `200 OK` with `Skill deleted`.

![Delete skill in Postman](screenshots/Screenshot%202026-12-18%20150750.webp)

### Verify the skill was deleted

GET for the same skill returned `404 Not Found` with `Skill not found`.

![Deleted skill lookup in Postman](screenshots/Screenshot%202026-12-18%20150832.webp)

### Delete the profile

DELETE returned `200 OK` with `Profile deleted`.

![Delete profile in Postman](screenshots/Screenshot%202026-12-18%20150857.webp)

### Verify the profile was deleted

GET for the same profile returned `404 Not Found` with `Profile not found`.

![Deleted profile lookup in Postman](screenshots/Screenshot%202026-12-18%20150916.webp)

### Handle an unexpected server error

I temporarily made `findAll()` throw an error to test the centralized handler. GET `/api/profiles` returned `500 Internal Server Error` with `Server error`.

![Server error in Postman](screenshots/Screenshot%202026-12-18%20151137.webp)

## Summary

I set up Express, separated the code into modules, and tested profile and skill operations in Postman. Repeating GET after DELETE confirmed that the records were gone. The assignment helped me see how a request moves from the router through validation and the controller to the model.
