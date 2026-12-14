<p align="center">
  <img src=".github/banner.jpeg" alt="Ivan Microservices Lab Banner" />
</p>

So, uh, i hate Node.js...

This is just a simple project, **not really intended to be anything serious—just a way to practice and refresh** the fundamentals of Node.js with TypeScript, after having dedicated my soul to NestJS (the best decision I’ve ever made).

## Tech stack

- [Node.js](https://nodejs.org/), a JavaScript runtime built on Chrome's V8 engine for running server-side code
- [Prisma](https://www.prisma.io/), a next-generation TypeScript and Node.js ORM for querying and migrating databases
- [Docker](https://www.docker.com/), a platform for packaging and running applications in isolated containers

## Commands

All commands are run from the root of the project, from a terminal:

| Command        | Action                                       |
| :------------- | :------------------------------------------- |
| `npm install` | Installs dependencies                        |
| `npm run dev`     | Starts local dev server at `localhost:4321`  |
| `npm run start`     | Starts local server at `localhost:4321`  |
| `build build`   | Builds the production site to `./dist/`      |



## Setup Database

```bash
docker compose up -d
```

Make sure the database is ready and the connection settings in .env match your Docker configuration.


## API Endpoints

Base URL: `http://localhost:3000/api`

| Method   | Endpoint        | Description              |
| -------- | --------------- | ------------------------ |
| `POST`   | `/todos`     | Create a todo         |
| `GET`    | `/todos`     | Retrieve all todos    |
| `GET`    | `/todos/:id` | Retrieve a todo by ID |
| `PUT`  | `/todos/:id` | Update a todo         |
| `DELETE` | `/todos/:id` | Delete a todo         |




## License

This project is licensed under the [MIT License](LICENSE).