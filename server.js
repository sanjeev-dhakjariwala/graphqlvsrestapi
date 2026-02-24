const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const cors = require('cors');
const restApi = require('./rest-api');
const { schema, rootValue } = require('./graphql-api');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.static('public')); // Serve frontend files

// Setup REST API
app.use('/rest', restApi);

// Setup GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: rootValue,
    graphiql: true, // Enable GraphiQL UI for testing
}));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`- Frontend: http://localhost:${PORT}`);
    console.log(`- REST API: http://localhost:${PORT}/rest`);
    console.log(`- GraphQL: http://localhost:${PORT}/graphql`);
});
