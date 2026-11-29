export default function harvest(app){
	const x = (req, res)=>{
		console.log(req);
		console.log(req.params);
		// const fruit = req.params.fruit;
		// const vege = req.params.vege;
		// const amount = req.params.amount;
		const {fruit,vege,amount} = req.params;
		// res.send(fruit+","+ vege+ ","+amount);
		res.send(req.params);
	}
	app.get("/Bunny5/:fruit/:vege/:amount", x);
	app.get("/Bunny5", x)
}