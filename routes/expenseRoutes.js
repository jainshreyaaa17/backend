import express from "express";
import { createExpense, deleteData, displayData, singleView, updateData } from "../controller/expenseController.js"; 
// instance because we do not install any packages
const router=express.Router();
// routes
// instance.Httpmethod('path','handlerFunction)
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleView/:id',singleView);
router.delete('/deleteData/:id',deleteData);
router.put('/update/:id',updateData);
export default router;