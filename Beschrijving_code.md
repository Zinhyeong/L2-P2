### const keys = {}; 



*// variable met een lege object, variable word gebruikt als "input reader", de gedecteerde key input word in dit object gevuld en naar de functie van dat key input gezocht.* 



&#x09;*Stel je hebt een functie voor w-key, a-key, maar NIET voor p-key, dat leest hij wel de p-key maar doet er niets mee.*

&#x09;	*Voorbeeld: functie voor w-key, a-key, maar NIET voor p-key*

&#x09;		*const keys = {keys.w = true, keys.a = true, keys.p = true} maar hij execute alleen de functies voor de keys. dat bestaat in het script, dus met keys.p = true wordt niet meer dan alleen gelezen.

	Waarom geen let maar const in dit scenario: In dit scenario gebruik ik een lege object waardoor we andere key inputs kunnen lezen, de value van de variable blijft een leeg object en niet een ander object oftewel we willen niet dat de value verandert van keys, dus const keys = {}; BLIJFT keys = {};, let keys = {}; kan -> keys = 'w'; voor dit variable is dus belangrijk dat we vaststellen dat hij ALTIJD een leeg object blijft die een of meerdere key inputs kan lezen ipv dat hij de waarde van keys verandert.*







### 

### window.addEventListener('keydown', function(event) of (event) => {

### &#x20;   keys\[event.key.toLowerCase()] = true;

### });



*// breakdown:
	window - representeert de browser window*

&#x09;*addEventListener - vertelt javascript om voor een event te luisteren "gebeurtenis"  //tweede deel is dus de actie die addEventListener naar luisterd*

&#x09;*'keydown' (type) - addEventListener luisterd of er een key wordt gedrukt*

&#x09;*function(variable) of (variable) => - activeert het functie die in {} staat na function(event) of (event) =>
	{keys\[event.key.toLowerCase()] = true;} - dit is de functie die wordt geactiveerd als er een 'keydown' event is\\*



*hoe het werkt: in je browser window (window.addEventListener) wacht de browser tot je een key indrukt. Als je de event triggered in dit geval 'keydown' (key ingedrukt), dan activeert je de volgende functie met een variable.*

*In dit geval is de functie dus van let keys eerste coderegel met een leeg object (dus de key die je hebt ingedrukt, NIET vaste key), die keys wordt als event actief is, de key die ingedrukt is, naar een LowerCase gebracht,*

*en wordt laten zien als true. 

Dus keys\['w'] = true;*







### let lastTime = 0; + function update(time) + requestAnimationFrame(update);



// breakdown:
	let lastTime = 0; is een variable die de timestamps opslaat in de values

&#x09;function update(time) - function + de naam van de functie + (parameter)

&#x09;requestAnimationFrame(update); - activeer (de functie naam) voordat de scherm opnieuw laad (dus elke frame)



