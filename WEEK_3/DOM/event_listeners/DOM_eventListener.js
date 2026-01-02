//! DOM EventListener
//* Attaches an event handler to the specified element(without overwriting existing event handlers)
//* U can add many event handlers(even of the same type) to the one element.
//* U can add event listeners to any DOM object not only HTML elements. i.e. the window object.
//* The addEventListener() method makes it easier to control how the event reacts to bubbling.
//* When using the addEventListener() method, the JS is separated from the HTML.
//* U can easily remove an event listener by using the removeEventListener() method.

//! Event Bubbling or Event Capturing?

//* Two ways of event propagation in HTML DOM-- >>  bubling and capturing

//? Event propagation is a way of defining the element order when an event occurs. If u
//? have a <p> element inside a <div> element, and the user clicks on the <p>
//? element, which elements's "click" event should be handled first?

//? In bubbling the inner most element's event is handled first and then the outer: the <p>
//? element's click event is handled first, then the <div> element's click event.

//? In capturing the outer most element's event is handled first and then the inner: the
//? <div> element's click event will be handled first, then the <p> element's click event.

//! addEventListener(event, function, useCapture);
//? Here above useCapture is by default false-->> bubbling and if true-->> Capturing