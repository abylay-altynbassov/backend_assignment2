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

<img width="1440" height="660" alt="Screenshot 2026-12-18 143106" src="https://github.com/user-attachments/assets/1d26e4d9-2220-47ab-8ba2-40a4f9f4ff67" />


<img width="1436" height="665" alt="Screenshot 2026-12-18 143139" src="https://github.com/user-attachments/assets/e28537b6-5259-4cd1-829d-1ee8187e920d" />


## 4. Controller

`controllers/profileController.js` reads IDs from `req.params` and submitted fields from `req.body`. It calls the model and sends the result as JSON with the appropriate HTTP status.

<img width="1515" height="723" alt="Screenshot 2026-12-18 143258" src="https://github.com/user-attachments/assets/7475fca9-4c6c-46d7-82dc-c60918f1983f" />


## 5. Validation middleware

`middleware/validation.js` checks the required profile fields, basic email format and skill name before POST and PUT requests reach the controller. Invalid input gets `400 Bad Request`. Valid input continues through `next()`.

<img width="1516" height="731" alt="Screenshot 2026-12-18 143325" src="https://github.com/user-attachments/assets/8a6cc040-bd06-4e03-9646-833a94584eb9" />


## 6. Modular routing

`routes/profileRoutes.js` uses `express.Router()` to connect each HTTP method and path to its controller. `app.js` mounts the router at `/api/profiles`.

<img width="1512" height="722" alt="Screenshot 2026-12-18 143346" src="https://github.com/user-attachments/assets/e3cfdc64-9edb-4dd3-99cf-393cd2e987e8" />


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

<img width="1105" height="880" alt="Screenshot 2026-12-18 143944" src="https://github.com/user-attachments/assets/23eea6c4-0f11-486c-8fc0-2707fbb16f80" />


### List profiles

GET returned `200 OK` with an array containing the new profile.

<img width="1116" height="826" alt="Screenshot 2026-12-18 144105" src="https://github.com/user-attachments/assets/dd7a0292-c176-4169-8189-f168f81bca9f" />


### Get one profile

GET by ID returned `200 OK` with profile `1`.

<img width="1142" height="756" alt="Screenshot 2026-12-18 144338" src="https://github.com/user-attachments/assets/04353b74-6b99-411c-9725-2d4f1ac5c9c7" />


### Update the profile

PUT returned `200 OK`. The professional title changed to Java Backend Developer and the profile kept the same ID.

<img width="1098" height="835" alt="Screenshot 2026-12-18 144436" src="https://github.com/user-attachments/assets/a9bc3c1c-7a38-43cf-89a8-05609db479b6" />


### Add a skill

POST returned `201 Created` and added Java with ID `2`.

<img width="1085" height="595" alt="Screenshot 2026-12-18 144559" src="https://github.com/user-attachments/assets/e45d65b4-99e3-4bcb-bb69-5b0bcd71fc02" />


### List skills

GET returned `200 OK` with an array containing Java.

<img width="1103" height="897" alt="Screenshot 2026-12-18 144714" src="https://github.com/user-attachments/assets/4cfc0ae4-04ac-4299-9e6f-92b096b677ba" />


### Get one skill

GET by skill ID returned `200 OK` with the Java skill.

<img width="1095" height="897" alt="Screenshot 2026-12-18 144753" src="https://github.com/user-attachments/assets/ab4c7521-e437-43a4-bc83-302074df939e" />


### Update the skill

PUT returned `200 OK` and changed the skill name from Java to Spring Boot.

<img width="1083" height="748" alt="Screenshot 2026-12-18 144910" src="https://github.com/user-attachments/assets/2c992468-78e9-4944-9677-91f84068ecd6" />


### Reject missing profile fields

Sending only `name` returned `400 Bad Request` with `All profile fields are required`.

<img width="1096" height="827" alt="Screenshot 2026-12-18 150511" src="https://github.com/user-attachments/assets/6165ec59-a5c5-4809-9718-06d682581828" />


### Reject an invalid email

An update with an invalid email returned `400 Bad Request` with `Invalid email`.

<img width="1097" height="915" alt="Screenshot 2026-12-18 150555" src="https://github.com/user-attachments/assets/25e71510-b944-457d-afdc-62e8c499753a" />


### Reject an empty skill name

An empty skill name returned `400 Bad Request` with `Skill name is required`.

<img width="1107" height="808" alt="Screenshot 2026-12-18 150625" src="https://github.com/user-attachments/assets/46f1810a-0dc7-4e46-b076-7991496cd361" />


### Reject malformed JSON

A request body missing its closing brace returned `400 Bad Request` with `Invalid JSON`.

<img width="1097" height="656" alt="Screenshot 2026-12-18 150654" src="https://github.com/user-attachments/assets/765c2af6-6fc6-49f6-9ca1-255f43d51f99" />

### Handle an unknown route

GET `/api/unknown` returned `404 Not Found` with `Route not found`.

<img width="1085" height="712" alt="Screenshot 2026-12-18 150722" src="https://github.com/user-attachments/assets/0d9a6d70-9949-49d1-ab7c-30d0d2496b27" />


### Delete the skill

DELETE returned `200 OK` with `Skill deleted`.

<img width="1092" height="675" alt="Screenshot 2026-12-18 150750" src="https://github.com/user-attachments/assets/524278d3-7500-4c47-b9a1-854b4553bc6d" />


### Verify the skill was deleted

GET for the same skill returned `404 Not Found` with `Skill not found`.

<img width="1098" height="650" alt="Screenshot 2026-12-18 150832" src="https://github.com/user-attachments/assets/42eaccf6-d4ee-411f-8242-62dc33b37775" />


### Delete the profile

DELETE returned `200 OK` with `Profile deleted`.

<img width="1105" height="667" alt="Screenshot 2026-12-18 150857" src="https://github.com/user-attachments/assets/a2c6e005-b0c4-49f2-97b3-f2ffdfc725e8" />


### Verify the profile was deleted

GET for the same profile returned `404 Not Found` with `Profile not found`.

<img width="1098" height="717" alt="Screenshot 2026-12-18 150916" src="https://github.com/user-attachments/assets/0eb1ecec-22e8-47b2-8ad5-0a5fd3ea3794" />


### Handle an unexpected server error

I temporarily made `findAll()` throw an error to test the centralized handler. GET `/api/profiles` returned `500 Internal Server Error` with `Server error`.

<img width="1077" height="676" alt="Screenshot 2026-12-18 151137" src="https://github.com/user-attachments/assets/223a9426-f221-47db-8da4-eaad67e0f1b9" />


## Summary

I set up Express, separated the code into modules, and tested profile and skill operations in Postman. Repeating GET after DELETE confirmed that the records were gone. The assignment helped me see how a request moves from the router through validation and the controller to the model.
