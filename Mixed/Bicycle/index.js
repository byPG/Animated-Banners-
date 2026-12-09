(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.F1 = function() {
	this.initialize(img.F1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1500,400);


(lib.F2 = function() {
	this.initialize(img.F2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,750,200);


(lib.F3 = function() {
	this.initialize(img.F3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,750,200);


(lib.logo = function() {
	this.initialize(img.logo);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,482,482);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.logo_guide = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.logo();
	this.instance.setTransform(-212.7,-212.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo_guide, new cjs.Rectangle(-212.7,-212.7,482,482), null);


(lib.logo_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// logo
	this.instance = new lib.logo();
	this.instance.setTransform(-217.4,-217.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo_1, new cjs.Rectangle(-217.4,-217.4,482,482), null);


(lib.img3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.F3();
	this.instance.setTransform(-149.5,-299.95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.img3, new cjs.Rectangle(-149.5,-299.9,750,199.99999999999997), null);


(lib.img2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.F2();
	this.instance.setTransform(-150,-299.95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.img2, new cjs.Rectangle(-150,-299.9,750,199.99999999999997), null);


(lib.img1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.F1();
	this.instance.setTransform(-149.5,-300.95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.img1, new cjs.Rectangle(-149.5,-300.9,1500,400), null);


(lib.flash = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Livello_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.792,1],-150.9,0,151,0).s().p("AuhGzIyItlMAvLAAAISINlg");
	this.shape.setTransform(208.975,43.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flash, new cjs.Rectangle(0,0,418,87), null);


(lib.F5_txt2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgdArIAAhVIAVAAQARAAALALQAKALAAASQAAAtgqAAgAgRgfIAAA/IAJABQALAAAIgJQAGgKABgPQAAgfgbAAIgIABg");
	this.shape.setTransform(13.6,0.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgZArIAAhVIAzAAIAAAKIgnAAIAAAYIAcAAIAAAJIgcAAIAAAgIAmAAIAAAKg");
	this.shape_1.setTransform(6.7,0.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgYArIAAhVIALAAIAABLIAmAAIAAAKg");
	this.shape_2.setTransform(0.575,0.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgYArIAAhVIALAAIAABLIAmAAIAAAKg");
	this.shape_3.setTransform(-5.525,0.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgYArIAAhVIAyAAIAAAKIgnAAIAAAYIAbAAIAAAJIgbAAIAAAgIAmAAIAAAKg");
	this.shape_4.setTransform(-11.95,0.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgBArIgghVIANAAIAVA+IAVg+IAMAAIgfBVg");
	this.shape_5.setTransform(-18.925,0.55);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAWArIgGgSIgfAAIgGASIgNAAIAihVIADAAIAgBVgAgLARIAYAAIgMglg");
	this.shape_6.setTransform(-24.975,0.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AARArIgWglIgNAAIAAAlIgLAAIAAhVIAJAAIAMAAQAeAAAAAYQAAAIgFAHQgFAFgHACIAZAngAgSgfIAAAcIAJAAQAJAAAFgDQAFgDAAgJQAAgHgFgDQgFgEgLAAIgHABg");
	this.shape_7.setTransform(-31.525,0.475);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgFArIAAhLIgcAAIAAgKIBDAAIAAAKIgdAAIAABLg");
	this.shape_8.setTransform(-38.975,0.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgXAnIAEgLIAJAFIAIABQAGAAAEgEQAFgDAAgHQAAgDgDgFQgCgDgIgEIgHgEQgJgDgEgGQgDgFAAgIQAAgKAHgGQAHgGAJgBQAOAAAGAGIgDAKIgIgEIgJgCQgEABgEADQgDADAAAGIABAGIADAFIAIAEIAHAEQAJADAEAGQADAGAAAIQAAAKgIAGQgHAIgMgBQgMAAgIgFg");
	this.shape_9.setTransform(-48.725,0.5);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgXAnIAEgLIAJAFIAIABQAGAAAEgEQAFgDAAgHQAAgDgDgFQgCgDgIgEIgHgEQgJgDgEgGQgDgFAAgIQAAgKAHgGQAHgGAJgBQAOAAAGAGIgDAKIgIgEIgJgCQgEABgEADQgDADAAAGIABAGIADAFIAIAEIAHAEQAJADAEAGQADAGAAAIQAAAKgIAGQgHAIgMgBQgMAAgIgFg");
	this.shape_10.setTransform(-54.475,0.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgZArIAAhVIAzAAIAAAKIgnAAIAAAYIAcAAIAAAJIgcAAIAAAgIAmAAIAAAKg");
	this.shape_11.setTransform(-60.35,0.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgYArIAAhVIALAAIAABLIAmAAIAAAKg");
	this.shape_12.setTransform(-66.475,0.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgdArIAAhVIAVAAQARAAALALQAKALAAASQAAAtgqAAgAgSgfIAAA/IAKABQALAAAIgJQAGgKAAgPQAAgfgaAAIgJABg");
	this.shape_13.setTransform(-76.95,0.475);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AAWArIgGgSIgfAAIgGASIgNAAIAihVIADAAIAgBVgAgLARIAYAAIgMglg");
	this.shape_14.setTransform(-84.425,0.45);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgZAgQgKgNAAgTQAAgSAKgNQAJgNAQAAQARAAAJAMQAKALAAAVQAAAVgKAMQgJAMgRgBQgQAAgJgMgAgRgYQgFAJAAAPQAAAOAGAKQAFAKALAAQALAAAGgJQAHgJAAgQQAAghgYAAQgLAAgGAJg");
	this.shape_15.setTransform(-92.025,0.5);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AARArIgWglIgNAAIAAAlIgLAAIAAhVIAJAAIAMAAQAeAAAAAYQAAAIgFAHQgFAFgHACIAZAngAgSgfIAAAcIAJAAQAJAAAFgDQAFgDAAgJQAAgHgFgDQgFgEgLAAIgHABg");
	this.shape_16.setTransform(-99.075,0.475);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgZArIAAhVIAyAAIAAAKIgmAAIAAAYIAcAAIAAAJIgcAAIAAAgIAmAAIAAAKg");
	this.shape_17.setTransform(-109.65,0.5);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AATArIAAgqIglAAIAAAqIgLAAIAAhVIALAAIAAAiIAlAAIAAgiIALAAIAABVg");
	this.shape_18.setTransform(-117.025,0.5);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgFArIAAhLIgcAAIAAgKIBDAAIAAAKIgdAAIAABLg");
	this.shape_19.setTransform(-124.425,0.5);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AARArIgWglIgNAAIAAAlIgLAAIAAhVIAJAAIAMAAQAeAAAAAYQAAAIgFAHQgFAFgHACIAZAngAgSgfIAAAcIAJAAQAJAAAFgDQAFgDAAgJQAAgHgFgDQgFgEgLAAIgHABg");
	this.shape_20.setTransform(-134.325,0.475);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgZAgQgKgNAAgTQAAgSAKgNQAJgNAQAAQARAAAJAMQAKALAAAVQAAAVgKAMQgJAMgRgBQgQAAgJgMgAgRgYQgFAJAAAPQAAAOAGAKQAFAKALAAQALAAAGgJQAHgJAAgQQAAghgYAAQgLAAgGAJg");
	this.shape_21.setTransform(-142.375,0.5);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgZArIAAhVIA0AAIAAAKIgpAAIAAAYIAdAAIAAAJIgdAAIAAAqg");
	this.shape_22.setTransform(-149.1,0.5);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgdArIAAhVIAVAAQARAAAKALQALALAAASQAAAtgqAAgAgSgfIAAA/IAKABQALAAAHgJQAIgKgBgPQAAgfgaAAIgJABg");
	this.shape_23.setTransform(-159.7,0.475);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgYArIAAhVIAxAAIAAAKIgmAAIAAAYIAbAAIAAAJIgbAAIAAAgIAmAAIAAAKg");
	this.shape_24.setTransform(-166.6,0.5);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AARArIgWglIgNAAIAAAlIgLAAIAAhVIAJAAIAMAAQAeAAAAAYQAAAIgFAHQgFAFgHACIAZAngAgSgfIAAAcIAJAAQAJAAAFgDQAFgDAAgJQAAgHgFgDQgFgEgLAAIgHABg");
	this.shape_25.setTransform(-173.075,0.475);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgZArIAAhVIAzAAIAAAKIgnAAIAAAYIAcAAIAAAJIgcAAIAAAgIAmAAIAAAKg");
	this.shape_26.setTransform(-180.05,0.5);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgZArIAAhVIAyAAIAAAKIgmAAIAAAYIAcAAIAAAJIgcAAIAAAgIAmAAIAAAKg");
	this.shape_27.setTransform(-186.5,0.5);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AAaArIgrg9IAAA8IgMAAIAAhUIAFAAIAqA6IAAg6IALAAIAABVg");
	this.shape_28.setTransform(-193.75,0.55);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgFArIAAhVIALAAIAABVg");
	this.shape_29.setTransform(-199.275,0.5);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgWAhQgLgMAAgVQAAgSALgNQALgNATAAQAOABAIAHIgFAKQgJgHgJAAQgMAAgIAJQgIAKAAAPQABAPAHAJQAIAJAMAAQAJAAAGgGIAAgUIgLAAIAAgJIAXAAIAAAkQgFAEgIADQgIACgJAAQgQABgKgMg");
	this.shape_30.setTransform(-205.2,0.5);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AAaArIgsg9IAAA8IgLAAIAAhUIAFAAIAqA6IAAg6IAMAAIAABVg");
	this.shape_31.setTransform(-212.85,0.55);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgYArIAAhVIAxAAIAAAKIgmAAIAAAYIAbAAIAAAJIgbAAIAAAgIAmAAIAAAKg");
	this.shape_32.setTransform(-219.7,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.F5_txt2, new cjs.Rectangle(-319.6,-9,433.1,19), null);


(lib.F3_txt1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAhA3Ig3hOIAABMIgOAAIAAhqIAGAAIA1BJIAAhJIAOAAIAABsg");
	this.shape.setTransform(122.375,14.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAZA3IgZhJIgYBJIgEAAIgihsIAPAAIAVBJIAZhJIADAAIAYBJIAVhJIAQAAIgiBsg");
	this.shape_1.setTransform(111.2,14.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AggAoQgLgRAAgXQAAgYALgPQAMgQAUAAQAVABAMAOQAMAOAAAaQAAAagMAPQgMAOgVAAQgUAAgMgPgAgVgeQgIALABATQgBARAIANQAHAMAOAAQAOAAAHgLQAJgMgBgTQAAgpgdAAQgOAAgHALg");
	this.shape_2.setTransform(99.75,14.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQgBAKgFAIQgHAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEAAgLQgBgJgGgEQgGgEgNAAIgJABg");
	this.shape_3.setTransform(86.4,14.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgbAuQgKgJAAgRIAAhKIAPAAIAABJQAAAKAGAGQAGAGAKAAQAKAAAHgGQAGgGAAgKIAAhJIAPAAIAABKQAAAQgLAJQgKAKgRAAQgRAAgKgJg");
	this.shape_4.setTransform(76.575,14.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AggAoQgMgRAAgXQAAgYAMgPQALgQAVAAQAVABAMAOQALAOAAAaQAAAagLAPQgMAOgVAAQgVAAgLgPgAgVgeQgHALAAATQAAARAHANQAIAMANAAQAOAAAHgLQAIgMAAgTQAAgpgdAAQgOAAgHALg");
	this.shape_5.setTransform(66.65,14.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgGA2IAAgwIgjg7IAPAAIAaAvIAbgvIAPAAIgjA7IAAAwg");
	this.shape_6.setTransform(57.325,14.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgGA2IAAgwIgjg7IAPAAIAaAvIAbgvIAPAAIgjA7IAAAwg");
	this.shape_7.setTransform(44.775,14.175);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_8.setTransform(36.75,14.175);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAhA3Ig3hOIAABMIgOAAIAAhqIAGAAIA1BJIAAhJIAOAAIAABsg");
	this.shape_9.setTransform(27.675,14.25);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQAAAKgHAIQgGAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEgBgLQAAgJgGgEQgGgEgOAAIgIABg");
	this.shape_10.setTransform(19.1,14.125);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgbAuQgKgJAAgRIAAhKIAPAAIAABJQAAAKAGAGQAGAGAKAAQAKAAAHgGQAGgGAAgKIAAhJIAPAAIAABKQAAAQgLAJQgKAKgRAAQgRAAgKgJg");
	this.shape_11.setTransform(9.275,14.275);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AggAoQgMgRAAgXQAAgYAMgPQAMgQATAAQAWABAMAOQALAOAAAaQAAAagLAPQgMAOgWAAQgTAAgMgPgAgVgeQgHALgBATQABARAHANQAIAMAMAAQAOAAAJgLQAHgMABgTQgBgpgeAAQgNAAgHALg");
	this.shape_12.setTransform(-0.65,14.2);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgUAwQgHgGgBgLIAOAAQABAKAKAAQAJABAEgFQAEgEAAgUIAAhCIAOAAIAABCQAAAWgGAKQgHAKgSAAQgKgBgHgGg");
	this.shape_13.setTransform(-9.65,14.25);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgGA2IAAgwIgjg7IAPAAIAaAvIAbgvIAPAAIgjA7IAAAwg");
	this.shape_14.setTransform(-21.375,14.175);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AAVA2IgcguIgPgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQAAAKgHAIQgGAHgIACIAfAxgAgWgnIAAAjIAKABQAMAAAHgFQAFgEAAgLQAAgJgGgEQgGgEgOAAIgIABg");
	this.shape_15.setTransform(-28.5,14.125);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgxAAIAAAdIAjAAIAAAMIgjAAIAAAnIAxAAIAAANg");
	this.shape_16.setTransform(-37.2,14.175);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgCA3IgohsIAQAAIAbBOIAbhOIAPAAIgnBsg");
	this.shape_17.setTransform(-45.9,14.25);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgxAAIAAAdIAjAAIAAAMIgjAAIAAAnIAwAAIAAANg");
	this.shape_18.setTransform(-54.05,14.175);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_19.setTransform(-66.6,14.175);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AAVA2IgdgyIgOAVIAAAdIgPAAIAAhrIAPAAIAAA6IAng6IAQAAIggAvIAlA8g");
	this.shape_20.setTransform(-74.675,14.175);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AAcA2IgIgWIgnAAIgIAWIgQAAIArhsIAEAAIAoBsgAgPAVIAfAAIgPgug");
	this.shape_21.setTransform(-83.925,14.1);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AAAA3IgZhGIgMBEIgOAAIAUhqIAGAAIAZBNIAYhNIAGAAIAWBqIgOAAIgMhEIgYBGg");
	this.shape_22.setTransform(-93.65,14.25);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIALgBIAQAAQAmAAgBAfQAAAKgFAIQgHAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEAAgLQgBgJgGgEQgGgEgNAAIgJABg");
	this.shape_23.setTransform(21.95,-6.325);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_24.setTransform(13.25,-6.275);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AAYA2IAAg0IgvAAIAAA0IgOAAIAAhrIAOAAIAAArIAvAAIAAgrIAOAAIAABrg");
	this.shape_25.setTransform(4.1,-6.275);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgHA2IAAhdIgiAAIAAgOIBTAAIAAAOIgkAAIAABdg");
	this.shape_26.setTransform(-5.125,-6.275);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIALgBIAQAAQAmAAgBAfQAAAKgFAIQgHAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEAAgLQgBgJgGgEQgGgEgNAAIgJABg");
	this.shape_27.setTransform(-12.7,-6.325);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgbAuQgKgJAAgRIAAhKIAPAAIAABJQAAAKAGAGQAGAGAKAAQAKAAAHgGQAGgGAAgKIAAhJIAPAAIAABKQAAAQgLAJQgKAKgRAAQgRAAgKgJg");
	this.shape_28.setTransform(-22.525,-6.175);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AggA2IAAhrIBBAAIAAAOIgzAAIAAAdIAlAAIAAAMIglAAIAAA0g");
	this.shape_29.setTransform(-30.825,-6.275);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgxAAIAAAdIAjAAIAAAMIgjAAIAAAnIAxAAIAAANg");
	this.shape_30.setTransform(-43.5,-6.275);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AAVA2IgcguIgPgBIAAAvIgPAAIAAhqIALgBIAQAAQAlAAAAAfQAAAKgFAIQgHAHgIACIAfAxgAgWgnIAAAjIAKABQAMAAAHgFQAFgEABgLQAAgJgHgEQgGgEgNAAIgJABg");
	this.shape_31.setTransform(-51.6,-6.325);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AggAnQgMgQAAgXQAAgXAMgQQALgPAVAAQAVgBAMAOQALAPAAAaQAAAZgLAQQgMAPgVgBQgVABgLgRgAgVgeQgHAKAAAUQAAASAHAMQAIAMANAAQAOAAAHgLQAIgLAAgUQAAgqgdAAQgOAAgHAMg");
	this.shape_32.setTransform(-61.6,-6.25);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIAPAAIAABeIAvAAIAAANg");
	this.shape_33.setTransform(-70,-6.275);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AghA2IAAhqIAVgBQAtAAABAfQAAAjgpAAIgLAAIAAApgAgSgnIAAAnIAKAAQAaAAAAgUQAAgUgcAAIgIABg");
	this.shape_34.setTransform(-78.15,-6.3);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AAZA2IgZgrIgZArIgPAAIAgg3Igdg0IAOAAIAXApIAYgpIAPAAIghA0IAjA3g");
	this.shape_35.setTransform(-86.775,-6.275);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgxAAIAAAdIAjAAIAAAMIgjAAIAAAnIAxAAIAAANg");
	this.shape_36.setTransform(-94.7,-6.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.F3_txt1, new cjs.Rectangle(-101,-17,266,41.9), null);


(lib.F2_txt1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgGA2IAAgwIgjg7IAPAAIAaAvIAbgvIAPAAIgjA7IAAAwg");
	this.shape.setTransform(46.325,22.175);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAVA2IgcguIgPgBIAAAvIgPAAIAAhqIALgBIAQAAQAlAAAAAfQABAKgHAIQgGAHgIACIAfAxgAgWgnIAAAjIAKABQAMAAAHgFQAFgEAAgLQABgJgHgEQgGgEgOAAIgIABg");
	this.shape_1.setTransform(39.2,22.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAcA2IgIgWIgnAAIgIAWIgQAAIArhsIAEAAIAoBsgAgPAVIAfAAIgPgug");
	this.shape_2.setTransform(29.875,22.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAhA3Ig3hOIAABMIgOAAIAAhqIAGAAIA1BJIAAhJIAOAAIAABsg");
	this.shape_3.setTransform(20.675,22.25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgGA2IAAhrIANAAIAABrg");
	this.shape_4.setTransform(13.825,22.175);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgkA2IAAhqIAagBQAVAAANANQANAOABAXQgBA5g0AAgAgWgnIAABPIANABQAOAAAIgLQAKgNgBgTQAAgmghAAIgLABg");
	this.shape_5.setTransform(7.4,22.15);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQgBAKgGAIQgGAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEAAgLQgBgJgGgEQgGgEgOAAIgIABg");
	this.shape_6.setTransform(-1.25,22.125);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AggAoQgMgRABgXQgBgYAMgPQAMgQATAAQAWABAMAOQAMAOgBAaQABAagMAPQgMAOgWAAQgTAAgMgPgAgVgeQgIAKAAAUQAAARAIANQAHAMANAAQAOAAAJgLQAHgMABgTQAAgqgfAAQgNAAgHAMg");
	this.shape_7.setTransform(-11.25,22.2);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_8.setTransform(-24.55,22.175);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAYA2IAAg0IgvAAIAAA0IgOAAIAAhrIAOAAIAAArIAvAAIAAgrIAOAAIAABrg");
	this.shape_9.setTransform(-33.7,22.175);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgHA2IAAhdIgiAAIAAgOIBTAAIAAAOIgkAAIAABdg");
	this.shape_10.setTransform(-42.925,22.175);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AglA2IAAhqIAbgBQAVAAANANQAOAOAAAXQAAA5g1AAgAgWgnIAABPIAMABQAOAAAKgLQAJgNAAgTQgBgmghAAIgLABg");
	this.shape_11.setTransform(-55.9,22.15);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AAhA3Ig3hOIAABMIgOAAIAAhqIAGAAIA1BJIAAhJIAOAAIAABsg");
	this.shape_12.setTransform(-65.525,22.25);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AggAoQgMgRAAgXQAAgYAMgPQAMgQATAAQAWABAMAOQALAOAAAaQAAAagLAPQgMAOgWAAQgTAAgMgPgAgVgeQgHAKgBAUQABARAHANQAIAMAMAAQAOAAAJgLQAHgMABgTQgBgqgeAAQgNAAgHAMg");
	this.shape_13.setTransform(-75.35,22.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgGA2IAAgwIgjg7IAPAAIAaAvIAbgvIAPAAIgjA7IAAAwg");
	this.shape_14.setTransform(-84.675,22.175);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_15.setTransform(-92.7,22.175);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AghA2IAAhqIAcgBQAPAAAJAHQAJAHgBAMQABAIgGAGQgFAGgIACQANADAGAGQAGAHAAAMQAAAOgKAJQgLAIgPAAgAgTABIAAApIAMABQANAAAHgGQAFgFAAgLQAAgLgFgFQgHgFgNAAgAgTgoIAAAfIAMAAQAUAAAAgRQAAgPgSAAIgOABg");
	this.shape_16.setTransform(-101,22.125);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgxAAIAAAdIAjAAIAAAMIgjAAIAAAnIAxAAIAAANg");
	this.shape_17.setTransform(34.7,1.725);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgkA2IAAhrIAaAAQAWAAANAOQANAOgBAWQABA5g1AAgAgWgnIAABPIANABQAOAAAIgLQAJgNAAgTQABgmgiAAIgLABg");
	this.shape_18.setTransform(26.05,1.7);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgGA2IAAhrIANAAIAABrg");
	this.shape_19.setTransform(19.125,1.725);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQAAAKgHAIQgGAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEgBgLQAAgJgGgEQgGgEgOAAIgIABg");
	this.shape_20.setTransform(13.25,1.675);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AAZA2IgZgrIgZArIgPAAIAgg3Igdg0IAOAAIAXApIAYgpIAPAAIghA0IAjA3g");
	this.shape_21.setTransform(-0.375,1.725);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AAcA3IgIgXIgnAAIgIAXIgQAAIArhsIAEAAIAoBsgAgPAVIAfAAIgPgug");
	this.shape_22.setTransform(-12.625,1.65);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AAVA2IgcguIgPgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQAAAKgHAIQgGAHgIACIAfAxgAgWgnIAAAjIAKABQAMAAAHgFQAFgEAAgLQAAgJgGgEQgGgEgOAAIgIABg");
	this.shape_23.setTransform(-20.85,1.675);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgbAuQgKgJAAgRIAAhKIAPAAIAABJQAAAKAGAGQAGAGAKAAQAKAAAHgGQAGgGAAgKIAAhJIAPAAIAABKQAAAQgLAJQgKAKgRAAQgRAAgKgJg");
	this.shape_24.setTransform(-30.675,1.825);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgHA2IAAhdIgiAAIAAgOIBTAAIAAAOIgkAAIAABdg");
	this.shape_25.setTransform(-39.875,1.725);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIAPAAIAABeIAvAAIAAANg");
	this.shape_26.setTransform(-46.05,1.725);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AAcA3IgIgXIgnAAIgIAXIgQAAIArhsIAEAAIAoBsgAgPAVIAfAAIgPgug");
	this.shape_27.setTransform(-54.675,1.65);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AAhA3Ig3hOIAABMIgOAAIAAhrIAGAAIA1BKIAAhKIAOAAIAABtg");
	this.shape_28.setTransform(-67.525,1.8);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgGA2IAAgwIgjg7IAPAAIAaAvIAbgvIAPAAIgjA7IAAAwg");
	this.shape_29.setTransform(-76.575,1.725);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQgBAKgFAIQgHAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEAAgLQgBgJgGgEQgGgEgNAAIgJABg");
	this.shape_30.setTransform(-83.7,1.675);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_31.setTransform(-92.4,1.725);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AAcA3IgIgXIgnAAIgIAXIgQAAIArhsIAEAAIAoBsgAgPAVIAfAAIgPgug");
	this.shape_32.setTransform(-101.075,1.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.F2_txt1, new cjs.Rectangle(-107.5,-9,185.1,41.9), null);


(lib.F1_txt1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape.setTransform(39.25,22.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AglA2IAAhrIAbAAQAVAAANANQAOAOAAAXQAAA5g1AAgAgWgnIAABPIAMABQAOAAAKgMQAJgLgBgUQAAgmghAAIgLABg");
	this.shape_1.setTransform(30.6,22);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgGA2IAAhrIANAAIAABrg");
	this.shape_2.setTransform(23.675,22.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAVA2IgcguIgPgBIAAAvIgPAAIAAhqIALgBIAQAAQAlAAAAAfQAAAKgFAIQgHAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAGgEABgLQAAgJgHgEQgGgEgNAAIgJABg");
	this.shape_3.setTransform(17.8,21.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgGA2IAAgwIgjg7IAPAAIAaAvIAbgvIAPAAIgjA7IAAAwg");
	this.shape_4.setTransform(4.325,22.025);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIALgBIAQAAQAmAAgBAfQAAAKgFAIQgHAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEAAgLQgBgJgGgEQgGgEgNAAIgJABg");
	this.shape_5.setTransform(-2.8,21.975);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_6.setTransform(-11.5,22.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgCA2IgohsIAQAAIAbBPIAahPIAQAAIgmBsg");
	this.shape_7.setTransform(-20.2,22.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_8.setTransform(-28.35,22.025);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAhA2Ig3hNIAABMIgOAAIAAhrIAGAAIA1BKIAAhKIAOAAIAABsg");
	this.shape_9.setTransform(-41.925,22.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgGA2IAAhrIANAAIAABrg");
	this.shape_10.setTransform(-48.775,22.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgBA2IgXhFIgNBEIgOAAIAUhrIAHAAIAZBOIAXhOIAGAAIAWBrIgNAAIgOhEIgXBFg");
	this.shape_11.setTransform(-60.65,22.1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AggAoQgMgQAAgYQAAgYAMgPQALgQAVAAQAVAAAMAPQALAOAAAaQAAAagLAPQgMAPgVAAQgVAAgLgQgAgVgfQgHALAAAUQAAARAHANQAIAMANAAQAOAAAHgLQAIgLAAgUQAAgpgdAAQgOgBgHALg");
	this.shape_12.setTransform(-71.05,22.05);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AglA2IAAhrIAbAAQAWAAAMANQANAOABAXQgBA5g0AAgAgWgnIAABPIAMABQAPAAAIgMQAKgLgBgUQAAgmghAAIgLABg");
	this.shape_13.setTransform(-80.45,22);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgxAAIAAAdIAjAAIAAAMIgjAAIAAAnIAxAAIAAANg");
	this.shape_14.setTransform(-89.05,22.025);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_15.setTransform(-97.1,22.025);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAVA2IgbguIgQgBIAAAvIgPAAIAAhqIAMgBIAPAAQAmAAAAAfQgBAKgGAIQgGAHgJACIAgAxgAgWgnIAAAjIAKABQANAAAFgFQAHgEgBgLQAAgJgGgEQgGgEgOAAIgIABg");
	this.shape_16.setTransform(-105.2,21.975);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AggA2IAAhrIBBAAIAAAOIgzAAIAAAdIAlAAIAAAMIglAAIAAA0g");
	this.shape_17.setTransform(-113.575,22.025);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AAVA2IgcguIgPgBIAAAvIgPAAIAAhqIALgBIAQAAQAlAAAAAfQAAAKgFAIQgHAHgIACIAfAxgAgWgnIAAAjIAKABQAMAAAHgFQAFgEABgLQAAgJgHgEQgGgEgNAAIgJABg");
	this.shape_18.setTransform(-7.5,1.525);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_19.setTransform(-16.2,1.575);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AAZA3IgZhJIgXBJIgFAAIgihsIAPAAIAWBJIAXhJIAFAAIAWBJIAXhJIAPAAIghBsg");
	this.shape_20.setTransform(-26.9,1.65);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AggAoQgMgRAAgXQAAgYAMgPQAMgQATAAQAWABAMAOQALAOAAAaQAAAagLAPQgMAOgWAAQgTAAgMgPgAgVgeQgHALgBATQABARAHANQAHAMANAAQAOAAAJgLQAHgMABgTQAAgpgfAAQgNAAgHALg");
	this.shape_21.setTransform(-38.35,1.6);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AghA2IAAhqIAUgBQAvAAAAAfQAAAjgpAAIgLgBIAAAqgAgSgnIAAAnIAKAAQAaAAAAgUQAAgUgcAAIgIABg");
	this.shape_22.setTransform(-47.3,1.55);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_23.setTransform(-60,1.575);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AAYA2IAAg0IguAAIAAA0IgPAAIAAhrIAPAAIAAArIAuAAIAAgrIAOAAIAABrg");
	this.shape_24.setTransform(-69.15,1.575);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgHA2IAAhdIgiAAIAAgOIBTAAIAAAOIgkAAIAABdg");
	this.shape_25.setTransform(-78.375,1.575);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIAPAAIAABeIAvAAIAAANg");
	this.shape_26.setTransform(-89.8,1.575);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgwAAIAAAdIAiAAIAAAMIgiAAIAAAnIAvAAIAAANg");
	this.shape_27.setTransform(-97.8,1.575);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgfA2IAAhrIA/AAIAAAOIgxAAIAAAdIAjAAIAAAMIgjAAIAAAnIAxAAIAAANg");
	this.shape_28.setTransform(-105.85,1.575);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AggA2IAAhrIBBAAIAAAOIgzAAIAAAdIAlAAIAAAMIglAAIAAA0g");
	this.shape_29.setTransform(-113.575,1.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.F1_txt1, new cjs.Rectangle(-120,-9.1,218.1,41.9), null);


(lib.cta = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// txt
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgbAuIAAhbIA3AAIAAALIgqAAIAAAaIAeAAIAAAJIgeAAIAAAiIApAAIAAALg");
	this.shape.setTransform(42.725,0.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AASAvIgXgoIgOgBIAAApIgNAAIAAhcIAKgBIAOAAQAgAAAAAaQAAAJgFAHQgGAHgHABIAbArgAgTghIAAAdIAJABQAKAAAGgDQAFgEAAgKQAAgHgGgEQgFgDgLAAIgIABg");
	this.shape_1.setTransform(35.725,0.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgcAjQgKgOAAgVQAAgUAKgOQALgNARAAQASAAAKAMQALANAAAWQAAAWgLANQgKANgSAAQgSAAgKgNgAgSgaQgGAJAAARQAAAPAGALQAGAKAMAAQAMAAAHgJQAGgKAAgRQAAgjgZgBQgMAAgGAKg");
	this.shape_2.setTransform(27.075,0.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AAAAvIgVg8IgLA7IgMAAIARhcIAGAAIAVBDIAUhDIAGAAIATBcIgMAAIgLg7IgVA8g");
	this.shape_3.setTransform(18.15,0.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AASAvIgXgoIgOgBIAAApIgNAAIAAhcIAKgBIAOAAQAgAAAAAaQAAAJgFAHQgGAHgHABIAbArgAgTghIAAAdIAJABQAKAAAGgDQAFgEAAgKQAAgHgGgEQgFgDgLAAIgIABg");
	this.shape_4.setTransform(6.325,0.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgbAuIAAhbIA3AAIAAALIgqAAIAAAaIAeAAIAAAJIgeAAIAAAiIApAAIAAALg");
	this.shape_5.setTransform(-1.175,0.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgCAvIgihdIAOAAIAXBDIAXhDIANAAIghBdg");
	this.shape_6.setTransform(-8.725,0.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgcAjQgKgOAAgVQAAgUAKgOQALgNARAAQASAAAKAMQALANAAAWQAAAWgLANQgKANgSAAQgSAAgKgNgAgSgaQgGAJAAARQAAAPAGALQAGAKAMAAQAMAAAHgJQAGgKAAgRQAAgjgZgBQgMAAgGAKg");
	this.shape_7.setTransform(-16.925,0.5);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgWAjQgLgNAAgWQAAgTAMgPQALgNAQAAQAQAAAIAFIgEALQgGgEgNgBQgMAAgHALQgHAKAAAQQAAAQAHAKQAIAJALAAQANABAHgKIAHAKQgLALgSAAQgRAAgKgNg");
	this.shape_8.setTransform(-25.225,0.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AgZAqIAFgMIAJAFIAJABQAGAAAFgDQAFgFAAgFQAAgGgDgDQgDgFgJgEIgHgEQgKgDgDgHQgEgFAAgJQAAgLAHgGQAIgHAKAAQAQAAAGAFIgEALQgDgCgFgCQgFgBgFAAQgFAAgEADQgDAEAAAGIABAGIAEAFIAIAFIAIAFQAJADAEAGQAEAGAAAKQAAALgIAHQgJAHgNAAQgMAAgJgGg");
	this.shape_9.setTransform(-32.225,0.5);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgGAuIAAhbIAMAAIAABbg");
	this.shape_10.setTransform(-37.15,0.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AggAvIAAhcIAXgBQATAAALAMQAMAMAAATQgBAygtAAgAgTgiIAABFIALAAQAMAAAHgKQAJgKgBgQQAAghgcAAIgKAAg");
	this.shape_11.setTransform(-42.7,0.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// bgr
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AsfCWIAAkrIY/AAIAAErg");

	this.timeline.addTween(cjs.Tween.get(this.shape_12).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta, new cjs.Rectangle(-80,-15,160,30), null);


(lib.black = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("A3bN9IAA75MAu3AAAIAAb5g");
	this.shape.setTransform(0.8,-183.85,1,1.1201,0,0,0,0.5,-89.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.black, new cjs.Rectangle(-149.7,-183.6,300,200), null);


(lib.ALFAROMEOSTELVIOF5_txt1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAiA5IgdgpIgFgHIgEAIIgdAoIgSAAIAsg6Igng3IASAAIAVAdIAIAOIAJgNIAXgeIARAAIgpA2IArA7g");
	this.shape.setTransform(60.2,-0.225);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAkA5IgNgiIgvAAIgNAiIgQAAIAshxIAQAAIAuBxgAgHgWIgMAgIAlAAIgMgeIgHgYQgCALgEALg");
	this.shape_1.setTransform(46.05,-0.225);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAgA5IgQgYIgLgPIgHgIIgGgDIgJgBIgSAAIAAAzIgOAAIAAhxIAxAAQAQAAAHADQAJADAEAIQAFAIAAAJQAAAMgIAJQgHAHgRACIAJAGQAGAGAHAJIATAfgAgjgGIAhAAQAJAAAHgCQAFgCAEgFQACgEAAgGQAAgIgFgFQgHgGgMAAIgkAAg");
	this.shape_2.setTransform(35.45,-0.225);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgZA1QgKgGgFgKQgEgLAAgSIAAhBIAPAAIAABBQAAAPADAHQADAHAHAEQAHAEAJAAQAQAAAHgIQAHgIAAgVIAAhBIAPAAIAABBQAAARgDAKQgFAKgKAHQgKAGgRAAQgPAAgKgFg");
	this.shape_3.setTransform(23.35,-0.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgHA5IAAhkIglAAIAAgNIBZAAIAAANIgmAAIAABkg");
	this.shape_4.setTransform(12.775,-0.225);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgjA5IAAhxIAQAAIAABkIA3AAIAAANg");
	this.shape_5.setTransform(4.9,-0.225);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAkA5IgNgiIgvAAIgNAiIgQAAIAshxIAPAAIAvBxgAgHgWIgNAgIAmAAIgMgeIgHgYQgCALgEALg");
	this.shape_6.setTransform(-5.15,-0.225);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAeA5Ig8hZIAABZIgOAAIAAhxIAPAAIA8BZIAAhZIAOAAIAABxg");
	this.shape_7.setTransform(-19.875,-0.225);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgHA5IAAgwIgshBIASAAIAWAiIALAUIAMgVIAXghIARAAIgtBBIAAAwg");
	this.shape_8.setTransform(-30.95,-0.225);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAfA5IgOgYIgMgPIgHgIIgGgDIgIgBIgSAAIAAAzIgQAAIAAhxIAzAAQAPAAAHADQAIADAGAIQAEAIAAAJQAAAMgIAJQgIAHgQACIAJAGQAHAGAFAJIAUAfgAgigGIAgAAQAKAAAFgCQAHgCACgFQADgEABgGQgBgIgFgFQgHgGgMAAIgjAAg");
	this.shape_9.setTransform(-41.2,-0.225);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgqA5IAAhxIBSAAIAAANIhCAAIAAAjIA+AAIAAANIg+AAIAAAnIBFAAIAAANg");
	this.shape_10.setTransform(-52.625,-0.225);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AAkA5IgNgiIgvAAIgNAiIgPAAIArhxIAPAAIAvBxgAgHgWIgNAgIAmAAIgMgeIgHgYQgCALgEALg");
	this.shape_11.setTransform(-63.45,-0.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ALFAROMEOSTELVIOF5_txt1, null, null);


// stage content:
(lib.index = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {F2_txt1:0};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		var img1 = this.img1;
		var logo = this.logo;
		var logo_guide = this.logo_guide;
		var F1_txt1 = this.F1_txt1;
		var img2 = this.img2;
		var F2_txt1 = this.F2_txt1;
		var img3 = this.img3;
		var F3_txt1 = this.F3_txt1;
		var img4 = this.img4;
		var F4_txt1 = this.F4_txt1;
		var black = this.black;
		var F5_txt1 = this.F5_txt1;
		var F5_txt2 = this.F5_txt2;
		var cta = this.cta;
		var cta2 = this.cta2;
		var flash = this.flash;
		
		
		var h = lib.properties.height;
		var w = lib.properties.width;
		
		
		function getTime(){
		    console.log(tl.duration());
		}
		
		
		this.tl = tl = gsap.timeline({onStart:getTime, repeat: 0, repeatDelay:0});
		
		
			tl	
		
		
			.add("frame1")
			.set(logo_guide, {visible: false})
			.from ([img1], {duration: 3, scale:.8,  ease: "circ.out"}, "frame1")
			.from ([F1_txt1], {duration: .75, x:"+=100", alpha:0, ease: Power2.easeOut}, "frame1+=1")
			.from (cta, {duration: .75, y:"+=100", alpha:0, ease: Power2.easeOut}, "frame1+=1.3")
		
			.add("frame2", "frame1+=4")
			.from ([img2], {duration:.75, alpha:0, scale:1.4,  ease: "circ.out"}, "frame2")
			.from ([F2_txt1], {duration: .75, x:"+=100", alpha:0, ease: Power2.easeOut}, "frame2+=.5")
		
			.add("frame3", "frame2+=3")
			.from ([img3], {duration:.75, alpha:0, scale:1.4,  ease: "circ.out"}, "frame3")
			.from ([F3_txt1], {duration: .75, x:"+=100", alpha:0, ease: Power2.easeOut}, "frame3+=.5")
		
			.add("frame4", "frame3+=3")
			.to(cta,{duration: .01, alpha:0, alpha:0, ease: Power2.easeOut}, "frame4")
			.from(cta2,{duration: .75, y:"+=100", alpha:0, alpha:0, ease: Power2.easeOut}, "frame4")
			.from ([black], {duration:.5, alpha:0, ease: "circ.out"}, "frame4")
			.to ([logo], {duration: .5, x: logo_guide.x, y: logo_guide.y, scaleX: logo_guide.scaleX, scaleY: logo_guide.scaleY, ease: Power1.easeInOut}, "frame4+=.5")
			.from ([F5_txt1], {duration: .5, alpha:0, ease: Power1.easeOut}, "frame4+=.5")
			.from ([F5_txt2], {duration: .5, y:"+=100", alpha:0, ease: Power1.easeOut}, "frame4+=1")
			.to ([flash], {duration: 1, x:"+=500", ease:Linear, repeat: 2}, "frame4+=1.2")
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// mask_idn (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AOTNoIAAjwIUAAAIAADwg");
	mask.setTransform(219.5054,87.2308);

	// flash
	this.flash = new lib.flash();
	this.flash.name = "flash";
	this.flash.setTransform(280.4,185.7,0.509,0.5436,0,0,0,419.4,89);

	var maskedShapeInstanceList = [this.flash];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.flash).wait(1));

	// cta2
	this.cta2 = new lib.cta();
	this.cta2.name = "cta2";
	this.cta2.setTransform(375.1,163.05,0.8,0.8,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.cta2).wait(1));

	// cta
	this.cta = new lib.cta();
	this.cta.name = "cta";
	this.cta.setTransform(74.1,173.05,0.8,0.8,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.cta).wait(1));

	// logo
	this.logo = new lib.logo_1();
	this.logo.name = "logo";
	this.logo.setTransform(29.55,29.3,0.09,0.09,0,0,0,0.6,0);

	this.timeline.addTween(cjs.Tween.get(this.logo).wait(1));

	// F5_txt2
	this.F5_txt2 = new lib.F5_txt2();
	this.F5_txt2.name = "F5_txt2";
	this.F5_txt2.setTransform(494.4,122.55,1.1576,1.1576,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.F5_txt2).wait(1));

	// F5_txt1
	this.F5_txt1 = new lib.ALFAROMEOSTELVIOF5_txt1();
	this.F5_txt1.name = "F5_txt1";
	this.F5_txt1.setTransform(377,100.75,1.1576,1.1576,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.F5_txt1).wait(1));

	// black
	this.black = new lib.black();
	this.black.name = "black";
	this.black.setTransform(375.25,67.55,2.5,1,0,0,0,0.4,-116.1);

	this.timeline.addTween(cjs.Tween.get(this.black).wait(1));

	// F3_txt1
	this.F3_txt1 = new lib.F3_txt1();
	this.F3_txt1.name = "F3_txt1";
	this.F3_txt1.setTransform(132.3,98.3,1.2,1.2,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.F3_txt1).wait(1));

	// img3
	this.img3 = new lib.img3();
	this.img3.name = "img3";
	this.img3.setTransform(375.95,101,1,1,0,0,0,226,-199);

	this.timeline.addTween(cjs.Tween.get(this.img3).wait(1));

	// F2_txt1
	this.F2_txt1 = new lib.F2_txt1();
	this.F2_txt1.name = "F2_txt1";
	this.F2_txt1.setTransform(112.85,100.35,1.2,1.2,0,0,0,-22.1,9.8);

	this.timeline.addTween(cjs.Tween.get(this.F2_txt1).wait(1));

	// img2
	this.img2 = new lib.img2();
	this.img2.name = "img2";
	this.img2.setTransform(375,100.95,1,1,0,0,0,225,-199);

	this.timeline.addTween(cjs.Tween.get(this.img2).wait(1));

	// F1_txt1
	this.F1_txt1 = new lib.F1_txt1();
	this.F1_txt1.name = "F1_txt1";
	this.F1_txt1.setTransform(143.15,101.15,1.2,1.2,0,0,0,-10.2,10.3);

	this.timeline.addTween(cjs.Tween.get(this.F1_txt1).wait(1));

	// img1
	this.img1 = new lib.img1();
	this.img1.name = "img1";
	this.img1.setTransform(374.25,99.55,0.5,0.5,0,0,0,599,-101.8);

	this.timeline.addTween(cjs.Tween.get(this.img1).wait(1));

	// logo_guide
	this.logo_guide = new lib.logo_guide();
	this.logo_guide.name = "logo_guide";
	this.logo_guide.setTransform(375.15,41.45,0.12,0.12,0,0,0,29.6,30.4);

	this.timeline.addTween(cjs.Tween.get(this.logo_guide).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(375,100,375.5,100.1);
// library properties:
lib.properties = {
	id: '01CFA39BDC1945B6927CEAE655CA6F42',
	width: 750,
	height: 200,
	fps: 60,
	color: "#000000",
	opacity: 1.00,
	manifest: [
		{src:"F1.jpg", id:"F1"},
		{src:"F2.jpg", id:"F2"},
		{src:"F3.jpg", id:"F3"},
		{src:"logo.png", id:"logo"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['01CFA39BDC1945B6927CEAE655CA6F42'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;