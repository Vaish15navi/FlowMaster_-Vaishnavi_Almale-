const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({ groupId: "notification-group" });

const run = async () => {

  await consumer.connect();
  console.log("Notification Service Connected to Kafka");

  await consumer.subscribe({
    topic: "notification-requested",
    fromBeginning: true
  });

  await consumer.run({
    eachMessage: async ({ message }) => {

      const data = JSON.parse(message.value.toString());

      console.log("Sending notification for workflow:", data.workflowId);

      console.log("Notification Sent Successfully");

    }
  });

};

run().catch(console.error);