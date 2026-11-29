import pathBunny from "./pathBunny";
import harvest from "./harvest";

export default function Animal(app){

	const hello=(req, res)=>{
		res.send("hello, bunny?");
	};

	app.get("/Bunny", hello);
	pathBunny(app);


	harvest(app);
}

