# Movie API Challenge

Welcome to the backend task! Your goal is to build a RESTful API for a movie library using Express and TypeScript.

## Getting Started

1.  **Fork** this repository.
2.  **Clone** your forked repository to your machine.
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Start the server**:
    ```bash
    npm run dev
    ```
5.  Open your browser to `http://localhost:8000`. You should see a success message.

## The Mission

You need to build an API that allows users to **view all movies** and **add a new movie**.

### 1. Structure

Create the following files:

- `src/models/movie.model.ts` (Interface)
- `src/controllers/movies.controller.ts` (Logic)
- `src/routes/movies.routes.ts` (Routes)
- `src/middleware/validate.middleware.ts` (Validation)

### 2. Requirements

#### Data Model

Your movie object should look like this:

```typescript
{
  id: number;
  title: string;
  genre: string;
}
```
