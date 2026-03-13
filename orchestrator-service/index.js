const express = require("express");
const { connectProducer, startConsumer } = require("./kafka");
const { startWorkflow, getWorkflowStatus } = require("./workflowController");
const { loadWorkflow } = require("./workflowLoader");

const app = express();
app.use(express.json());

const PORT = 3000;

// health check
app.get("/", (req, res) => {
  res.send("FlowMaster Orchestrator Running");
});

// start workflow
app.post("/workflows", startWorkflow);

// get workflow status
app.get("/workflows/:id", getWorkflowStatus);

async function startServer() {

  await connectProducer();

  // start saga failure listener
  await startConsumer();

  // load workflow definition from YAML
  const workflow = loadWorkflow();

  app.listen(PORT, () => {
    console.log(`Orchestrator running on port ${PORT}`);
  });

}

startServer();