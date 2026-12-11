import { error, log } from "console";
import express from "express";
import fs from "fs";
import cors from "cors";
const app = express();
const PORT = 4000;
app.use(express.json());
app.use(
  cors({
    origin: "https://expense-web-kappa.vercel.app",
  }),
);
const getexpensesDataFromJson = () => {
  const rawData = fs.readFileSync("expenses.json", "utf-8");
  return JSON.parse(rawData);
};
const setExpensesDatatoJson = (data) => {
  fs.writeFileSync("expenses.json", JSON.stringify(data, null, 2));
};
app.get("/expenses", (req, res) => {
  const expensData = getexpensesDataFromJson();
  res.json(expensData);
});
app.get("/expenses/:id", (req, res) => {
  const findId = Number(req.params.id);
  const expensData = getexpensesDataFromJson();
  const foundExpenseData = expensData.find((expen) => expen.id === findId);
  if (foundExpenseData) {
    res.json(foundExpenseData);
  } else {
    res.status(404).send("Iim zarlaga oldsongui !!");
  }
});
app.post("/expenses", (req, res) => {
  const newExpenses = req.body;
  const expensData = getexpensesDataFromJson();
  const id =
    expensData.length > 0 ? expensData[expensData.length - 1].id + 1 : 1;

  expensData.push({
    id: id,
    ...newExpenses,
  });
  setExpensesDatatoJson(expensData);
  return res.json(expensData);
});
app.put("/expenses/:id", (req, res) => {
  const findId = Number(req.params.id);

  const data = req.body;

  const expensData = getexpensesDataFromJson();

  const remaingData = expensData.map((expen) => {
    if (expen.id === findId) {
      return { ...expen, ...data };
    } else {
      return expen;
    }
  });

  setExpensesDatatoJson(remaingData);

  return res.json(remaingData);
});
app.delete("/expenses/:id", (req, res) => {
  const deleteId = Number(req.params.id);
  const expensData = getexpensesDataFromJson();
  const remaingData = expensData.filter((expen) => expen.id !== deleteId);
  setExpensesDatatoJson(remaingData);
  return res.json(remaingData);
});
app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`http://localhost:${PORT}`);
});
