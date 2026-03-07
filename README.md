# Assignment #6: Course Database Assignment

A simple course catalog management API built with Express.js and SQLite.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create database and tables:
   ```bash
   node database/setup.js
   ```

3. Seed database with sample data:
   ```bash
   node database/seed.js
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

## File Structure

```
server.js
database/
├── setup.js
├── seed.js
└── university.db
package.json
README.md
```
## Postman Tests link: https://nguyen-ekko-4110423.postman.co/workspace/Ekko-Nguyen's-Workspace~3e63061b-f179-44ba-8e4f-e1de8950bbe9/collection/52611259-8d3ea07f-e77b-4136-81c9-28bb48a43408?action=share&source=copy-link&creator=52611259