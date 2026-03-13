const { producer } = require("./kafka");
const pool = require("./db");
const { v4: uuidv4 } = require("uuid");

// START WORKFLOW
async function startWorkflow(req, res) {

  const workflowId = uuidv4();

  // Save workflow in PostgreSQL
  await pool.query(
    "INSERT INTO workflows(id,status) VALUES($1,$2)",
    [workflowId, "started"]
  );

  // Send event to Kafka
  await producer.send({
    topic: "workflow-started",
    messages: [
      {
        value: JSON.stringify({
          workflowId,
          status: "started"
        })
      }
    ]
  });

  res.json({
    message: "Workflow started",
    workflowId
  });
}

// GET WORKFLOW STATUS
async function getWorkflowStatus(req, res) {

  const { id } = req.params;

  const result = await pool.query(
    "SELECT * FROM workflows WHERE id=$1",
    [id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({
      message: "Workflow not found"
    });
  }

  res.json(result.rows[0]);
}

module.exports = {
  startWorkflow,
  getWorkflowStatus
};