import swagger_autogen from "swagger-autogen";
const outputFile = "./swagger-output.json"; // THE NAME OF THE FILE WE WANT IT TO CREATE SO AS TO STORE THE DOCS
const endpointsFiles = ["./servers.js"]; //relative path of the server.js and the file containg the routes endpoint
swagger_autogen(outputFile, endpointsFiles).then(() => {
  console.log("swagger file generated");
});
