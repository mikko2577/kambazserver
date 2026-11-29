export default function pathBunny(app){
	const hello = (req, res)=>{
		console.log(Object.keys(req))
		console.log(req.params)

		const name = req.params.name
		const color = req.params.color
		res.send(color + name)
	}
	app.get("/bunny/pathBunny/:color/:name",hello)

}

