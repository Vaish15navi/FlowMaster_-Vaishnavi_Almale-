const fs = require("fs");
const yaml = require("js-yaml");

function loadWorkflow() {

  try {

    const fileContents = fs.readFileSync("./workflow.yaml", "utf8");

    const data = yaml.load(fileContents);

    console.log("Workflow loaded from YAML:", data);

    return data;

  } catch (e) {

    console.error("Error reading workflow.yaml:", e);

  }

}

module.exports = { loadWorkflow };