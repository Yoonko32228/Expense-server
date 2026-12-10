import { error, log } from "console";
import express from "express";
import fs from "fs";
const app = express();
const PORT = 4000;
app.use(express.json());

const getexpensesDataFromJson = () => {
  const rawData = fs.readFileSync("expenses.json", "utf-8");
  return JSON.parse(rawData);
};
const setExpensesDatatoJson = (data) => {
  fs.writeFileSync("expenses.json", JSON.stringify(data, null, 2));
};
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

  let expensData = getexpensesDataFromJson();

  expensData = expensData.map((expen) => {
    if (expen.id === findId) {
      return { ...expen, ...data };
    } else {
      return expen;
    }
  });

  setExpensesDatatoJson(expensData);

  return res.json(expensData);
});
app.delete("/expenses/:id", (req, res) => {
  const deleteId = Number(req.params.id);
  let expensData = getexpensesDataFromJson();
  expensData = expensData.filter((expen) => expen.id !== deleteId);
  setExpensesDatatoJson(expensData);
  return res.json(expensData);
});
app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`http://localhost:${PORT}`);
});
