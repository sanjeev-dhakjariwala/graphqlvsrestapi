# GraphQL vs REST API Proof of Concept (POC)

This is a very simple Proof of Concept (POC) demonstrating the core differences between REST and GraphQL, particularly how GraphQL solves two major problems associated with traditional REST APIs:

1.  **Over-fetching**: Retrieving more data than necessary (e.g., getting a full user object when you only want their name).
2.  **Under-fetching (N+1 Problem)**: Requiring multiple sequential network requests to gather related data (e.g., getting a user, then their posts, then the comments for each post).

## Features

-   **Backend**: Node.js & Express server serving both a REST API and a GraphQL API from the exact same mock data.
-   **Frontend**: A simple vanilla JavaScript, HTML, and CSS (with a dark-mode glassmorphism aesthetic) application that allows you to execute and compare requests side-by-side.

## Requirements

-   Node.js installed on your machine.

## Installation & Setup

1.  Clone this repository.
2.  Navigate to the project directory:
    ```bash
    cd graphql-restapi
    ```
3.  Install the necessary dependencies:
    ```bash
    npm install
    ```
4.  Start the server:
    ```bash
    npm start
    ```
5.  Open your browser and navigate to `http://localhost:4000` to view the UI and run the scenarios.
    -   The REST API endpoints are accessible starting at `http://localhost:4000/rest`
    -   The GraphQL endpoint and GraphiQL interface are accessible at `http://localhost:4000/graphql`

## Scenarios Demonstrated

### Scenario 1: Over-fetching

We want to display a list of all user **names**.
*   **REST**: Returns the entire user object including emails and ages, wasting bandwidth on data we won't show.
*   **GraphQL**: We send a query specifically asking *only* for `name`. The payload returned is significantly smaller.

### Scenario 2: Under-fetching (N+1 Problem)

We want to fetch a single user (ID: 1), all their posts, and all the comments on those posts.
*   **REST**: We must make a cascading "waterfall" of requests: First to get the user, second to get their posts, and then one additional request for *every single post* to get its comments.
*   **GraphQL**: We send a single, deeply nested query defining the whole tree of data we want (User -> Posts -> Comments). The server resolves it and returns it all in one single network request, drastically reducing latency.

## Tech Stack

*   **Node.js**: JavaScript runtime environment.
*   **Express**: Web framework for handling HTTP routing.
*   **Express-GraphQL / GraphQL**: Reference implementation of GraphQL for Node.js.
*   **Vanilla HTML/JS/CSS**: Used for the minimal frontend testing UI.
