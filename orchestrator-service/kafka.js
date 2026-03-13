const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "flowmaster",
  brokers: ["localhost:9092"]
});

// Producer
const producer = kafka.producer();

// Consumer for orchestrator
const consumer = kafka.consumer({ groupId: "orchestrator-group" });

async function connectProducer() {
  await producer.connect();
  console.log("Kafka Producer Connected");
}

async function startConsumer() {

  await consumer.connect();

  await consumer.subscribe({
    topic: "payment-failed",
    fromBeginning: true
  });

  console.log("Orchestrator listening for payment failures...");

  await consumer.run({
    eachMessage: async ({ message }) => {

      const data = JSON.parse(message.value.toString());

      console.log("Payment failed for workflow:", data.workflowId);

      // send rollback event
      await producer.send({
        topic: "verification-rollback",
        messages: [
          {
            value: JSON.stringify({
              workflowId: data.workflowId
            })
          }
        ]
      });

      console.log("Rollback event sent to verification service");

    }
  });

}

module.exports = {
  producer,
  connectProducer,
  startConsumer
};