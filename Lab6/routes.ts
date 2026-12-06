import mongoose from "mongoose";
import {v4 as uuidv4} from "uuid";
import model from "./model";


export default function Lab6(app){
	// reports whether Mongoose is really connected
	app.get("/lab6/status", (req, res) => {
		const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
		const connected = mongoose.connection.readyState === 1;
		res.json({
			mongo: connected,
			database: connected ? mongoose.connection.name : "not configured",
			note : configured ? process.env.DATABASE_CONNECTION_STRING : "DATABASE_CONNECTION_STRING not set",
		});
	});

	app.get("/lab6/todos", async (req, res) => {
		const { completed } = req.query;
		const filter: Record<string, unknown> = {};
		if (completed === "true" || completed === "false") {
			filter.completed = completed === "true";
		}
		res.json(await model.find(filter));
	});
	app.get("/lab6/todos/:id", async (req, res) => {
		const todo = await model.findById(req.params.id);
		if (!todo) { res.sendStatus(404); return; }
		res.json(todo);
	});
	app.post("/lab6/todos", async (req, res) => {
		const todo = await model.create({
			title: req.body.title,
			completed: Boolean(req.body.completed),
			_id: uuidv4(),
		});
		res.json(todo);
	});
	app.put("/lab6/todos/:id", async (req, res) => {
		const todo = await model.findByIdAndUpdate(
			req.params.id, { $set: req.body }, { returnDocument: "after", runValidators: true });
		if (!todo) { res.sendStatus(404); return; }
		res.json(todo);
	});
	app.delete("/lab6/todos/:id", async (req, res) => {
		const status = await model.deleteOne({ _id: req.params.id });
		res.json(status);
	});
}
