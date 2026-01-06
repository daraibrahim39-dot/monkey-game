/*

The Game Project

Week 3

Game interaction

*/


var gameChar_x;
var gameChar_y;
var floorPos_y;
var isLeft;
var isRight;
var isPlummeting;
var isFalling;
var clouds;
var canyon;
var mountain;
var trees_x;
var cameraPosX;
var bananaimg;
var banana;
var bananas_X;
var bananacollected;

function preload()
{
	bananaimg = loadImage("banana.png");
}

function setup()
{
	createCanvas(1024, 576);
	floorPos_y = height * 3/4;
	gameChar_x = width/2;
	gameChar_y = floorPos_y;
	isLeft = false;
	isRight = false;
	isPlummeting = false;
	isFalling = false;
	bananacollected = false;

	trees_x = [70, 720, 1300];

	// cloud = {
	// 	pos_x: 100,
	// 	pos_y: 80,
	// 	diameter: 50,
	// }

	clouds = [
		{pos_x: 100, pos_y: 80, diameter: 1.0},	
		{pos_x: 300, pos_y: 180, diameter: 1.0},
		{pos_x: 500, pos_y: 80, diameter: 1.0},
		{pos_x: 700, pos_y: 180, diameter: 1.0},
		{pos_x: 900, pos_y: 80, diameter: 1.0}
	];

	tree = {
	 pos_X: 800,
	 pos_Y: 360, 
	 width: 30, 
	 height: 73, 
	 scale: 2.0
	};
	
	canyon = {
		pos_x: 200,
		pos_y: floorPos_y,
		width: 100,
		height: 200
	};

	mountain = [ {
		peak_x: 500, peak_y: 200, 
		bottom: floorPos_y,
		bottom_x1: 400, bottom_x2: 600},
		 {
		peak_x: 0, peak_y: 200, 
		bottom: floorPos_y,
		bottom_x1: -100, bottom_x2: 100},
	{
		peak_x: 1000, peak_y: 200, 
		bottom: floorPos_y,
		bottom_x1: 900, bottom_x2: 1100} ]

		banana = {
			yPos: 320,
			diameter: 1.0
		}
		bananas_X = [820]
}

function draw()
{

	///////////DRAWING CODE//////////

	cameraPosX = gameChar_x - width/2

	// background(100,155,255); //fill the sky blue
	let topColor= color(0,140,255)
	let bottomColor= color(255)

	for (let y = 0; y<height; y++) {
		let amount = map(y, 0, height-100, 0, 1);
		let interpolatedColor= lerpColor(topColor, bottomColor, amount);
		stroke (interpolatedColor);
		line (0,y,width , y) };


	//draw some green ground
	noStroke();
	fill(0,155,0);
	rect(0, floorPos_y, width, height - floorPos_y);
	fill(100,50,0);
	rect(0, floorPos_y+20, width, height - floorPos_y);

	push();
	translate (-cameraPosX, 0)

	//Cloud Drawings

	// fill(250);
	// ellipse (
	// 	cloud.pos_x,
	// 	cloud.pos_y,
	// 	cloud.diameter);

	// ellipse (
	// 	cloud.pos_x + 25,
	// 	cloud.pos_y,
	// 	cloud.diameter - 10);

	// ellipse (
	// 	cloud.pos_x + 50,
	// 	cloud.pos_y,
	// 	cloud.diameter - 20);



	// fill(250);
	// ellipse (
	// 	cloud.pos_x +200,
	// 	cloud.pos_y + 30,
	// 	cloud.diameter);
	
	// ellipse (
		// 	cloud.pos_x + 225,
		// 	cloud.pos_y + 30,
		// 	cloud.diameter - 10);
		
		// ellipse (
			// 	cloud.pos_x + 250,
			// 	cloud.pos_y + 30,
			// 	cloud.diameter - 20);
			// Image(bananacol, 200,200);
			
	for (var i = 0 ; i < clouds.length ; i++)
	{

	noStroke();
	fill(250);
	ellipse(
		clouds[i].pos_x, clouds[i].pos_y, 
		40 * clouds[i].diameter, 40 * clouds[i].diameter);

	ellipse(
		clouds[i].pos_x + 25, clouds[i].pos_y, 
		30 * clouds[i].diameter, 30 * clouds[i].diameter);
	ellipse(
		clouds[i].pos_x + 45, clouds[i].pos_y, 
		25 * clouds[i].diameter, 25 * clouds[i].diameter);

	}

		//Mountain Drawing

		for (var i = 0 ; i < mountain.length ; i++)
	{
	fill (98, 80, 80);
	triangle (
		mountain[i].peak_x + 50, mountain[i].peak_y - 30, 
		mountain[i].bottom_x1 + 50, mountain[i].bottom, 
		mountain[i].bottom_x2 + 50, mountain[i].bottom);

	fill (113, 93, 93);
	triangle (
		mountain[i].peak_x, mountain[i].peak_y, 
		mountain[i].bottom_x1, mountain[i].bottom, 
		mountain[i].bottom_x2, mountain[i].bottom);

	fill (113, 93, 93);
	triangle (
		mountain[i].peak_x + 100, mountain[i].peak_y, 
		mountain[i].bottom_x1 + 100, mountain[i].bottom, 
		mountain[i].bottom_x2 + 100, mountain[i].bottom);
	}

	//tree


	for (var i = 0 ; i < trees_x.length ; i++)
	{
		
	noStroke();
	fill(50,30,0);
	rect (trees_x[i], tree.pos_Y, tree.width, tree.height);
	fill(0,100,0);
	triangle (trees_x[i]-80,tree.pos_Y,trees_x[i]+110,tree.pos_Y,trees_x[i]+15,tree.pos_Y-110)
	triangle (trees_x[i]-70,tree.pos_Y-60,trees_x[i]+100,tree.pos_Y-60,trees_x[i]+15,tree.pos_Y-150)
	}


	//draw the canyon



	for (var i=0 ; i < 9 ; i++)
	{
		
	fill(227,241,255);
	rect (
		canyon.pos_x + i * 600,
		canyon.pos_y,
		canyon.width,
		canyon.height);
		if (dist (gameChar_x,gameChar_y, canyon.pos_x + 50 + i * 600, canyon.pos_y)<40)
	{
		gameChar_y+=5
		
	}

	}

	// //Mountain Drawing

	// fill (98, 80, 80);
	// triangle (
	// 	mountain.peak_x + 50, mountain.peak_y - 30, 
	// 	mountain.bottom_x1 + 50, mountain.bottom, 
	// 	mountain.bottom_x2 + 50, mountain.bottom);

	// fill (113, 93, 93);
	// triangle (mountain.peak_x, mountain.peak_y, 
	// 	mountain.bottom_x1, mountain.bottom, 
	// 	mountain.bottom_x2, mountain.bottom);

	// fill (113, 93, 93);
	// triangle (mountain.peak_x + 100, mountain.peak_y, 
	// 	mountain.bottom_x1 + 100, mountain.bottom, 
	// 	mountain.bottom_x2 + 100, mountain.bottom);

	
	if (bananacollected == false)
		{
	image (
		bananaimg, 
		bananas_X[0], banana.yPos, 
		banana.diameter * 30, banana.diameter * 30)
	}

		if (dist(gameChar_x, gameChar_y, bananas_X[0], banana.yPos)< 60)
		{
			bananacollected = true;
		}

	//the game character
	if(isLeft && isFalling)
	{
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 60, 30, 30);

	ellipse(gameChar_x - 15, gameChar_y - 60, 10, 10);
	ellipse(gameChar_x + 15, gameChar_y - 60, 10, 10);

	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 59, 25, 23);

	fill(255);
	ellipse(gameChar_x - 7, gameChar_y - 60, 5, 5);
	ellipse(gameChar_x + 7, gameChar_y - 60, 5, 5);
	fill(0);
	ellipse(gameChar_x + 6.5, gameChar_y - 60, 3, 3);
	ellipse(gameChar_x - 7.5, gameChar_y - 60, 3, 3);

	fill(0);
	ellipse(gameChar_x, gameChar_y - 57, 3, 3);

	noFill();
	stroke(0);
	arc (gameChar_x, gameChar_y-55, 8, 5, 0, PI);

	noStroke();
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 31, 25, 30);
	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 31, 20, 25);

	push ();
	fill(140,70,20);
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-10, gameChar_y-30, 14, 15, PI, PI + HALF_PI);
	arc(gameChar_x+10, gameChar_y-30, 14, 15, PI, PI + HALF_PI);
	pop ();

	push();
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-5, gameChar_y-18, 3, 10, HALF_PI, PI);
	arc(gameChar_x+5, gameChar_y-18, 3, 10, HALF_PI, PI);
	pop();
 

	}
	else if(isRight && isFalling)
	{
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 60, 30, 30);

	ellipse(gameChar_x - 15, gameChar_y - 60, 10, 10);
	ellipse(gameChar_x + 15, gameChar_y - 60, 10, 10);

	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 59, 25, 23);

	fill(255);
	ellipse(gameChar_x - 7, gameChar_y - 60, 5, 5);
	ellipse(gameChar_x + 7, gameChar_y - 60, 5, 5);
	fill(0);
	ellipse(gameChar_x - 6.5, gameChar_y - 60, 3, 3);
	ellipse(gameChar_x + 7.5, gameChar_y - 60, 3, 3);

	fill(0);
	ellipse(gameChar_x, gameChar_y - 57, 3, 3);

	noFill();
	stroke(0);
	arc (gameChar_x, gameChar_y-55, 8, 5, 0, PI);

	noStroke();
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 31, 25, 30);
	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 31, 20, 25);

	push ();
	fill(140,70,20);
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-10, gameChar_y-30, 14, 15, -HALF_PI, 0);
	arc(gameChar_x+10, gameChar_y-30, 14, 15, -HALF_PI, 0);
	pop ();

	push();
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-5, gameChar_y-18, 3, 10, 0, HALF_PI);
	arc(gameChar_x+5, gameChar_y-18, 3, 10, 0, HALF_PI);
	pop();



	}
	else if(isLeft)
	{
fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 60, 30, 30);

	ellipse(gameChar_x - 15, gameChar_y - 60, 10, 10);
	ellipse(gameChar_x + 15, gameChar_y - 60, 10, 10);

	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 59, 25, 23);

	fill(255);
	ellipse(gameChar_x - 7, gameChar_y - 60, 5, 5);
	ellipse(gameChar_x + 7, gameChar_y - 60, 5, 5);
	fill(0);
	ellipse(gameChar_x - 7.5, gameChar_y - 60, 3, 3);
	ellipse(gameChar_x + 6.5, gameChar_y - 60, 3, 3);

	fill(0);
	ellipse(gameChar_x, gameChar_y - 57, 3, 3);

	noFill();
	stroke(0);
	arc (gameChar_x, gameChar_y-55, 8, 5, 0, PI);

	noStroke();
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 31, 25, 30);
	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 31, 20, 25);

	push ();
	fill(140,70,20);
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-10, gameChar_y-27, 14, 25, PI, PI + HALF_PI);
	arc(gameChar_x+10, gameChar_y-27, 14, 25, PI, PI + HALF_PI);
	pop ();

	push();
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-5, gameChar_y-18, 3, 30, HALF_PI, PI);
	arc(gameChar_x+5, gameChar_y-18, 3, 30, HALF_PI, PI);
	pop();

	}
	else if(isRight)
	{
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 60, 30, 30);

	ellipse(gameChar_x - 15, gameChar_y - 60, 10, 10);
	ellipse(gameChar_x + 15, gameChar_y - 60, 10, 10);

	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 59, 25, 23);

	fill(255);
	ellipse(gameChar_x - 7, gameChar_y - 60, 5, 5);
	ellipse(gameChar_x + 7, gameChar_y - 60, 5, 5);
	fill(0);
	ellipse(gameChar_x - 6.5, gameChar_y - 60, 3, 3);
	ellipse(gameChar_x + 7.5, gameChar_y - 60, 3, 3);

	fill(0);
	ellipse(gameChar_x, gameChar_y - 57, 3, 3);

	noFill();
	stroke(0);
	arc (gameChar_x, gameChar_y-55, 8, 5, 0, PI);

	noStroke();
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 31, 25, 30);
	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 31, 20, 25);

	push ();
	fill(140,70,20);
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-10, gameChar_y-27, 14, 25, -HALF_PI, 0);
	arc(gameChar_x+10, gameChar_y-27, 14, 25, -HALF_PI, 0);
	pop ();

	push();
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-5, gameChar_y-18, 3, 30, 0, HALF_PI);
	arc(gameChar_x+5, gameChar_y-18, 3, 30, 0, HALF_PI);
	pop();


	}
	else if(isFalling || isPlummeting)
	{
		fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 60, 30, 30);

	ellipse(gameChar_x - 15, gameChar_y - 60, 10, 10);
	ellipse(gameChar_x + 15, gameChar_y - 60, 10, 10);

	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 59, 25, 23);

	fill(255);
	ellipse(gameChar_x - 7, gameChar_y - 60, 5, 5);
	ellipse(gameChar_x + 7, gameChar_y - 60, 5, 5);
	fill(0);
	ellipse(gameChar_x - 7, gameChar_y - 60, 3, 3);
	ellipse(gameChar_x + 7, gameChar_y - 60, 3, 3);

	fill(0);
	ellipse(gameChar_x, gameChar_y - 57, 3, 3);

	noFill();
	stroke(0);
	arc (gameChar_x, gameChar_y-55, 8, 5, 0, PI);

	noStroke();
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 31, 25, 30);
	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 31, 20, 25);

	push ();
	fill(140,70,20);
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-10, gameChar_y-30, 14, 15, PI, PI + HALF_PI);
	arc(gameChar_x+10, gameChar_y-30, 14, 15, -HALF_PI, 0);
	pop ();

	push();
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-5, gameChar_y-18, 3, 10, HALF_PI, PI);
	arc(gameChar_x+5, gameChar_y-18, 3, 10, 0, HALF_PI);
	pop();


	}
	else
	{
		fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 60, 30, 30);

	ellipse(gameChar_x - 15, gameChar_y - 60, 10, 10);
	ellipse(gameChar_x + 15, gameChar_y - 60, 10, 10);

	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 59, 25, 23);

	fill(255);
	ellipse(gameChar_x - 7, gameChar_y - 60, 5, 5);
	ellipse(gameChar_x + 7, gameChar_y - 60, 5, 5);
	fill(0);
	ellipse(gameChar_x - 7, gameChar_y - 60, 3, 3);
	ellipse(gameChar_x + 7, gameChar_y - 60, 3, 3);

	fill(0);
	ellipse(gameChar_x, gameChar_y - 57, 3, 3);

	noFill();
	stroke(0);
	arc (gameChar_x, gameChar_y-55, 8, 5, 0, PI);

	noStroke();
	fill(140,70,20);
	ellipse(gameChar_x, gameChar_y - 31, 25, 30);
	fill(200,130,60);
	ellipse(gameChar_x, gameChar_y - 31, 20, 25);

	push ();
	fill(140,70,20);
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-10, gameChar_y-27, 14, 25, PI, PI + HALF_PI);
	arc(gameChar_x+10, gameChar_y-27, 14, 25, -HALF_PI, 0);
	pop ();

	push();
	noFill();
	stroke(140,70,20);
	strokeWeight(3);
	arc(gameChar_x-5, gameChar_y-18, 3, 30, HALF_PI, PI);
	arc(gameChar_x+5, gameChar_y-18, 3, 30, 0, HALF_PI);
	pop();

	pop();


	}

	///////////INTERACTION CODE//////////
	//Put conditional statements to move the game character below here
	if(isLeft==true)
	{
		gameChar_x-=7;
	}4
	if(isRight==true)
	{
		gameChar_x+=7;
	}
	if(isPlummeting==true)
	{
		// gameChar_y=gameChar_y-150
		gameChar_y=gameChar_y - 100
	}
	if(gameChar_y < floorPos_y)
	{
		gameChar_y+=5;
		isFalling = true;
		isPlummeting = false;
	}
	else {
		isFalling = false;
	}
	// if (dist (gameChar_x,gameChar_y, canyon.pos_x + 50, canyon.pos_y)<40)
	// {
	// 	gameChar_y+=5
		
	// }
	if(gameChar_y>floorPos_y+20)
		{
			gameChar_y= gameChar_y+30
			isLeft = false;
			isRight = false;
			isPlummeting = false;
	}
	if (gameChar_y > 580)
	{
		gameChar_x = width/2;
		gameChar_y = floorPos_y;
		bananacollected = false;
	}
	// if (gameChar_x == width/2)
	// {
	// 	clouds.pos_x = 100;
	// 	canyon.pos_x = 200;
		
	// 	mountain.peak_x=500;
	// 	mountain.bottom_x1=400;
	// 	mountain.bottom_x2=600;
	// }
}

function keyPressed()
{
	// if statements to control the animation of the character when
	// keys are pressed.
	if(keyCode == 65 || keyCode == 37)
	{
		isLeft = true;
	}
	if(keyCode == 68 || keyCode == 39)
	{
		isRight = true;
	}
	if(keyCode == 32 || keyCode == 87)
	{
		isPlummeting = true;
	}
		if(isFalling==true)
	{
		isPlummeting = false;
	}

	//open up the console to see how these work
	console.log("keyPressed: " + key);
	console.log("keyPressed: " + keyCode);
}

function keyReleased()
{
	// if statements to control the animation of the character when
	// keys are released.
	if(keyCode == 65 || keyCode == 37)
	{
		isLeft = false;
	}
	if(keyCode == 68 || keyCode == 39)
	{
		isRight = false;
	}


	console.log("keyReleased: " + key);
	console.log("keyReleased: " + keyCode);
}
