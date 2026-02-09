const textarea = document.getElementById("text-area");
const counter = document.getElementById("counter");
const limit = 50;
textarea.addEventListener("input", () => {
    const length = textarea.value.length;
    counter.textContent = `${length}/50`;
    if (length > limit) {
        counter.classList.add("red");
    } else {
        counter.classList.remove("red");
    }
});
const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (text === "") return;
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
    input.value = "";
});
const button = document.getElementById("btn");
button.addEventListener("click", function () {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;});

//
// const body=document.body
// const logBox=document.createElement("div")
//
// body.appendChild(logBox)
// function log(t){logBox.textContent+=t+"\n"}
// window.addEventListener("load",()=>log("load"))
// document.addEventListener("DOMContentLoaded",()=>log("dom"))
//
// const b1=document.createElement("button")
// b1.textContent="b1"
// body.appendChild(b1)
// b1.addEventListener("click",()=>log("b1 click"))
//
// const b2=document.createElement("button")
// b2.textContent="b2"
// body.appendChild(b2)
// b2.addEventListener("dblclick",()=>log("b2 dbl"))
// const b3=document.createElement("button")
// b3.textContent="b3"
// body.appendChild(b3)
// b3.addEventListener("mouseover",()=>log("b3 over"))
//
// const b4=document.createElement("button")
// b4.textContent="b4"
// body.appendChild(b4)
// b4.addEventListener("mouseout",()=>log("b4 out"))
// const input1=document.createElement("input")
// body.appendChild(input1)
// input1.addEventListener("input",()=>log("input "+input1.value))
// input1.addEventListener("keydown",e=>log("down "+e.key))
// input1.addEventListener("keyup",e=>log("up "+e.key))
// const input2=document.createElement("input")
// body.appendChild(input2)
// input2.addEventListener("focus",()=>log("focus"))
// input2.addEventListener("blur",()=>log("blur"))
// const link=document.createElement("a")
// link.href="#"
// link.textContent="link"
// body.appendChild(link)
// link.addEventListener("click",e=>{e.preventDefault();log("link")})
//
// document.addEventListener("mousemove",e=>log("move "+e.clientX))
//
// document.addEventListener("mousedown",()=>log("down"))
//
// document.addEventListener("mouseup",()=>log("up"))
//
// document.addEventListener("contextmenu",e=>{e.preventDefault();log("menu")})
//
// window.addEventListener("resize",()=>log("resize"))
//
// window.addEventListener("scroll",()=>log("scroll"))
//
// setTimeout(()=>log("timeout1"),500)
// setTimeout(()=>log("timeout2"),1000)
// setTimeout(()=>log("timeout3"),1500)
//
// let i1=setInterval(()=>log("int1"),2000)
// setTimeout(()=>clearInterval(i1),7000)
// const f=document.createElement("form")
// const fi=document.createElement("input")
// fi.type="text"
// const fb=document.createElement("button")
// fb.textContent="send"
// f.appendChild(fi)
// f.appendChild(fb)
// body.appendChild(f)
// f.addEventListener("submit",e=>{e.preventDefault();log("submit "+fi.value)})
// document.addEventListener("copy",()=>log("copy"))
// document.addEventListener("cut",()=>log("cut"))
// document.addEventListener("paste",()=>log("paste"))
// document.addEventListener("keydown",e=>log("doc down "+e.key))
// document.addEventListener("keyup",e=>log("doc up "+e.key))
//
// const d1=document.createElement("div")
// d1.textContent="box"
// d1.style.width="100px"
// d1.style.height="50px"
// d1.style.background="gray"
// body.appendChild(d1)
// d1.addEventListener("mouseenter",()=>log("enter"))
// d1.addEventListener("mouseleave",()=>log("leave"))
// d1.addEventListener("mousemove",()=>log("move div"))
//
// const s=document.createElement("select")
// const o1=document.createElement("option")
// o1.value="a"
// o1.textContent="a"
// const o2=document.createElement("option")
// o2.value="b"
// o2.textContent="b"
// s.appendChild(o1)
// s.appendChild(o2)
// body.appendChild(s)
// s.addEventListener("change",()=>log("select "+s.value))
// window.addEventListener("online",()=>log("online"))
// window.addEventListener("offline",()=>log("offline"))
// const b5=document.createElement("button")
// b5.textContent="color"
// body.appendChild(b5)
// b5.addEventListener("click",()=>body.style.background="rgb("+Math.random()*255+","+Math.random()*255+","+Math.random()*255+")")
// const b6=document.createElement("button")
// b6.textContent="scroll"
// body.appendChild(b6)
// b6.addEventListener("click",()=>window.scrollTo(0,document.body.scrollHeight))
// document.addEventListener("wheel",e=>log("wheel "+e.deltaY))
// document.addEventListener("touchstart",()=>log("touch start"))
// document.addEventListener("touchend",()=>log("touch end"))
// document.addEventListener("visibilitychange",()=>log("visibility"))
// const obs=new MutationObserver(()=>log("mutation"))
// obs.observe(logBox,{childList:true})
// const r=new ResizeObserver(()=>log("resize obs"))
// r.observe(d1)
// const k=document.createElement("button")
// k.textContent="key"
// body.appendChild(k)
// k.tabIndex=0;
// k.addEventListener("keydown",e=>log("btn key "+e.key))
// k.addEventListener("keyup",e=>log("btn key up "+e.key))
//
// const body=document.body
// const output=document.createElement("div")
// body.appendChild(output)
// function write(text){output.textContent+=text+"\n"}
// window.addEventListener("load",function(){write("window load")})
// document.addEventListener("DOMContentLoaded",function(){write("dom loaded")})
// const buttonClick=document.createElement("button")
// buttonClick.textContent="Click"
// body.appendChild(buttonClick)
// buttonClick.addEventListener("click",function(){write("button click")})
// const buttonDouble=document.createElement("button")
// buttonDouble.textContent="Double Click"
// body.appendChild(buttonDouble)
// buttonDouble.addEventListener("dblclick",function(){write("button double click")})
// const buttonHover=document.createElement("button")
// buttonHover.textContent="Hover"
// body.appendChild(buttonHover)
// buttonHover.addEventListener("mouseover",function(){write("mouse over")})
// buttonHover.addEventListener("mouseout",function(){write("mouse out")})
// const inputText=document.createElement("input")
// inputText.type="text"
// body.appendChild(inputText)
// inputText.addEventListener("input",function(){write("input "+inputText.value)})
// inputText.addEventListener("keydown",function(e){write("key down "+e.key)})
// inputText.addEventListener("keyup",function(e){write("key up "+e.key)})
// const inputFocus=document.createElement("input")
// inputFocus.type="text"
// body.appendChild(inputFocus)
// inputFocus.addEventListener("focus",function(){write("focus")})
// inputFocus.addEventListener("blur",function(){write("blur")})
// const link=document.createElement("a")
// link.href="#"
// link.textContent="Link"
// body.appendChild(link)
// link.addEventListener("click",function(e){e.preventDefault();write("link click")})
// const box=document.createElement("div")
// box.style.width="120px"
// box.style.height="60px"
// box.style.background="lightgray"
// box.textContent="Box"
// body.appendChild(box)
//
// box.addEventListener("mouseenter",function(){write("mouse enter box")})
//
// box.addEventListener("mouseleave",function(){write("mouse leave box")})
//
// box.addEventListener("mousemove",function(){write("mouse move box")})
//
// document.addEventListener("mousedown",function(){write("mouse down")})
//
// document.addEventListener("mouseup",function(){write("mouse up")})
//
// document.addEventListener("mousemove",function(e){write("mouse move "+e.clientX)})
// document.addEventListener("contextmenu",function(e){e.preventDefault();write("context menu")})
// document.addEventListener("wheel",function(e){write("wheel "+e.deltaY)})
// const form=document.createElement("form")
// const formInput=document.createElement("input")
// formInput.type="text"
// const formButton=document.createElement("button")
// formButton.textContent="Send"
// form.appendChild(formInput)
// form.appendChild(formButton)
// body.appendChild(form)
// form.addEventListener("submit",function(e){e.preventDefault();write("form submit "+formInput.value)})
// const select=document.createElement("select")
// const optionA=document.createElement("option")
// optionA.value="A"
// optionA.textContent="A"
// const optionB=document.createElement("option")
// optionB.value="B"
// optionB.textContent="B"
// select.appendChild(optionA)
// select.appendChild(optionB)
// body.appendChild(select)
// select.addEventListener("change",function(){write("select "+select.value)})
// setTimeout(function(){write("timeout 1")},1000)
// setTimeout(function(){write("timeout 2")},2000)
// let intervalId=setInterval(function(){write("interval")},3000)
// setTimeout(function(){clearInterval(intervalId);write("interval stop")},10000)
// window.addEventListener("resize",function(){write("resize")})
// window.addEventListener("scroll",function(){write("scroll")})
//
// window.addEventListener("online",function(){write("online")})
//
// window.addEventListener("offline",function(){write("offline")})
//
// document.addEventListener("copy",function(){write("copy")})
//
// document.addEventListener("cut",function(){write("cut")})
//
// document.addEventListener("paste",function(){write("paste")})
//
// const keyButton=document.createElement("button")
