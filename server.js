
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static('public'));

app.get('/', function(req, res){
    res.sendFile(__dirname + '/index.html');
});

app.post('/', function(req, res){
    var num1 = Number(req.body.num1);
    var num2 = Number(req.body.num2);
    var operation = req.body.operation;
    var result;


    function add(a, b){
        return  a + b;
    }
    
    function sub(a, b){
        return a - b;
    }

    function mul(a, b){
        return a * b;
    }

    function div(a, b){
        return a / b;
    }

    switch(operation){
        case "add":
            result = add(num1, num2);
            break;
        case "sub":
            result = sub(num1, num2);
            break;
        case "mul":
            result = mul(num1, num2);
            break;
        case "div":
            result = div(num1, num2);
            break;
        default:
            result = "Invalid operation";
    }

    // if(operation === "add"){
    //     result = add(num1, num2);
    // }
    // else if(operation === "sub"){
    //     result = sub(num1, num2);
    // }
    // else if(operation === "mul"){
    //     result = mul(num1, num2);
    // }
    // else if(operation === "div"){
    //     result = div(num1, num2);
    // }
    // else{
    //     result = "Invalid operation";
    // }

    res.send("<h3 style='text-align:center; color: white;background-color: black;padding: 10px;border-radius: 10px;';>The result of your computation is: " + result + "</h3>");
});

app.listen(5000, function(){
    console.log('The server is running on port 5000');
});