require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("apollo-server-express");

const connectDB = require("./config/db");
const typeDefs = require("./graphql/typeDefs");
const resolvers = require("./graphql/resolvers");

const upload = require("./middleware/upload");


async function start() {
    const app = express();
    app.use(cors());
    app.use(express.json());

    await connectDB(process.env.MONGO_URI);

    const apollo = new ApolloServer({
        typeDefs,
        resolvers
    });

    app.post("/upload", (req, res) => {
        upload.single("image")(req, res, (err) => {
            if (err) {
                return res.status(400).json({
                    message: "Upload middleware error",
                    error: err.message || String(err)
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    message: "No file received. In Postman use form-data key 'image' as File."
                });
            }

            return res.json({
                message: "Upload successful",
                url: req.file.path,
                public_id: req.file.filename
            });
        });
    });

    await apollo.start();
    apollo.applyMiddleware({ app, path: "/graphql" });

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
        console.log(`🚀 GraphQL ready at http://localhost:${PORT}${apollo.graphqlPath}`);
    });
}

start();