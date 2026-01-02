//! Document Object Model ---> A standard for how to get, change, add, or delete HTML elements
//? JS makes the HTML page active and dynamic via DOM
//* Eg: U want an button to change colours when it gets clicked or an image to appear when the mouse hovers over 
//* that --> first u need to reference those elements from ur JS

//TODO: What is DOM??--> Language independent 
//* A programming interface for web documents
//* DOM is not a programming language
//* Represents the page so that programs can change the document structure,
//* style, and content
//* The DOM is a tree-like representation of the web page that gets loaded into the browser.
//* The DOM represents the document as nodes and objects
//* Without it, the JS language wouldn't have any model or notion of web pages, HTML documents, SVG documents
//* and their component parts.
//* Web API to build websites

//! Accessing the DOM

//* when u create a script, whether inline in a <script> element or included in the web page,
//* u can immediately begin using API for the document or window objects to manipulate the 
//* document itself

//* THE DOM was designed to be independent of any programming language, making the 
//* structural representation of the document available from a single, consistent API

//? Eg:
/*
<script>
    //* run this function when the document is loaded 
    window.onload = () => {
       //* create a couple of elements in an otherwise empty HTML page
       const heading = document.createElement("h1");
       const headingText = document.createTextNode("Big Head!");
       heading.appendChild(headingText);
       document.body.appendChild(heading);
    };
</script> 
*/

//* DOM--> It represents the web page using the series of objects. The main object of the document 
//* object, which in turn houses other objects which also house their own objects and so on...

//? When a web browser parses an HTML document, it builds a DOM tree, and 
//? then uses it to display the document 

//!THE DOCUMENT OBJECT
//* This is the top most object in the DOM. It has properties 
//* and methods which u can use  to get info about the document using the rule known as dot notation.
  

//! The createElement() method: --> Create a specified element and insert it into the DOM
 
//* const para = document.createElement("p");
//* para.innerText = "This is a paragraph created via DOM. ";
//* document.body.appendChild(para);

//? Finding HTML elements--> If u want to manipulate HTML elements
//* But we need to find the elements first. Multiple ways:
//* Finding HTML elements by id
//* Finding HTML elements by tag name
//* Finding HTML elements by class name
//* Finding HTML elements by selectors-->> Access one or more elements from the DOM that matches one or more CSS selectors
//? Finds all the HTML elements that match a specified CSS selector(id, class names, types, attrubutes, values of attributes etc..)
//? use the querySelectorAll() method.
//? and querySelector()-->> gives the first one that it sees

//* Finding HTML elements by HTML object collections***

//* Let's look at all the other elements u can see as well
//* document.anchors
//* document.body
//* document.documentElement
//* document.embeds
//* document.forms
//* Document.head
//* Document.images
//* Document.links
//* Document.scripts
//* document.title

//! Changing HTML elements
//* Property                                      Description
//* element.innerHTML= new html content       change the inner HTML of the element
//* element.attribute= new value              change the attribute value of the HTML element
//* element.style.property= new style         change the style of an HTML element

//* Method                                        Description
//* element.setAttribute(attribute, value)    change the attribute of an HTML element

//! Dynamic HTML content
//* document.write(): write directly to the HTML output stream
//* Never use document.write() after the document is loaded.It will overwrite 
//* the document
//* The setAttribute() method sets a new value to an attribute
//* If the attribute doesn't exists, it created first
//* element.setAttribute("style", "background-color:red"); vs
//* element.style.backgroundColor = "red";-->> this is good

//! Adding and Deleting Elements
//* Method                                Description
//* document.createElement(element)       Create an HTML element
//* document.removeChild(element)         Remove an HTML element
//* document.appendChild(element)         Add an HTML element 
//* document.replaceChild(new, old)       Replace an HTML element
//* document.write(text)                  Write into the HTML output stream

//! The node method:
//* U can access any element by using the following properties with the node object:

//* node.childNodes-->> accesses the child nodes of the selected parent.
//* node.firstChild-->> accesses the first child of a selected parent.
//* node.lastChild-->> accesses the last child of a selected parent.
//* node.nextSibling-->> accesses the next consecutive element(sibling) of a selected element.
//* node.previousSibling-->> accesses the previous element(sibling) of a selected element

//! A common error in DOM processing is to expect an element node to contain text.
//* <title id="demo">DOM Tutorial</title>

//* myTitle = document.getElementById("demo").innerHTML
//* <--or-->
//* myTitle = document.getElementById("demo").firstChild.nodeValue;
//* <--or-->
//* myTitle = document.getElementById('demo').children[0].nodeValue;

//! Now, lets say u don't have access to the calculation logic on the frontend.
//! Let's assume it's a hard problem that someone has exposed on the backend server And u need to hit the backend  server and get back the value
