export default function QueryParameters(app){
	const calculator = (req, res) =>{
		const {a,b,operation}= req.query;
		//req.query:  [Object: null prototype] { bunny: 'joel', carrot: '3' }

		/*https://www.google.com/search
		?q=cat
		&oq=cat
		&gs_lcrp=EgZjaHJvbWUqBwgAEAAYjwIyBwgAEAAYjwIyCggBEC4YsQMYgAQyEwgCEC4YgwEYxwEYsQMY0QMYgAQyHAgDEC4YgwEYrwEYxwEYsQMYgAQYigUYjgUYjQYyDQgEEC4YgwEYsQMYgAQyBwgFEAAYgAQyEAgGEC4YgwEYsQMYgAQYigUyEwgHEAAYgwEYsQMYgAQYigUYjQYyBwgIEAAYgAQyBwgJEAAYjwLSAQkzMjUzajBqMTWoAgiwAgHxBTDqKqQ4Yi9O
		&sourceid=chrome
		&source=chrome.rb
		&ie=UTF-8
		*/

		let result = 0;
		console.log("req.query: ",req.query)
		console.log("a=",a,"b=",b,"operation=",operation)
		const a1=parseInt(a);
		const b1=parseInt(b);
		if(operation=="add"){
			result = a1 + b1;
		}
		else if(operation=="subtract"){
			result = a1 - b1;
		}
		else if(operation=="multiply"){
			result = a1 * b1;
		}
		else if(operation=="divide"){
			result = a1 / b1;
		}
		else{
			result = "invalid operation!"
		}
		res.send(result.toString());
	}
	app.get("/lab5/calculator", calculator);
}