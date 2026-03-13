const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "payment-service",
  brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({ groupId: "payment-group" });
const producer = kafka.producer();

const run = async () => {

  await consumer.connect();
  await producer.connect();

  console.log("Payment Service Connected to Kafka");

  await consumer.subscribe({
    topic: "payment-requested",
    fromBeginning: true
  });

  await consumer.run({
    eachMessage: async ({ message }) => {

      const data = JSON.parse(message.value.toString());

      console.log("Payment Requested for workflow:", data.workflowId);

      console.log("Processing Payment...");

      // simulate payment processing delay
      setTimeout(async () => {

        // simulate success or failure randomly
        const success = Math.random() > 0.5;

        if (success) {

          console.log("Payment Completed");

          await producer.send({
            topic: "notification-requested",
            messages: [
              {
                value: JSON.stringify({
                  workflowId: data.workflowId
                })
              }
            ]
          });

          console.log("Notification event sent");

        } else {

          console.log("Payment Failed");

          await producer.send({
            topic: "payment-failed",
            messages: [
              {
                value: JSON.stringify({
                  workflowId: data.workflowId
                })
              }
            ]
          });

          console.log("Payment failure event sent");

        }

      }, 2000);

    }
  });

};

run().catch(console.error);