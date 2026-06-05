import Counter from "@/models/counter.model";

export const generateUserId = async () => {
  const counter = await Counter.findOneAndUpdate(
    { name: "userId" },
    { $inc: { sequence: 1 } },
    {
      new: true,
      upsert: true,
    }
  );
    console.log("Counter:", counter);

  return `USER${String(counter.sequence).padStart(
    4,"0"
  )}`;
};