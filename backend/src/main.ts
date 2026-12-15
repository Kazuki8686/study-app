import express from "express";

const app = express();

app.get("/health", (_req, res) => {
  return res.send("Study App Is Running");
});

app.listen(process.env.PORT, () => console.log(`Study App Is Running At :${process.env.PORT}`));

