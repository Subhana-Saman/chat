import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
import {getDatabase , ref, push, onChildAdded }  from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js"

const firebaseConfig = {
    apiKey: "AIzaSyCE00Iq-vCIz19uuD_CsB5S9TeJs9MKLgM",
    authDomain: "real-time-database-8ca56.firebaseapp.com",
    databaseURL: "https://real-time-database-8ca56-default-rtdb.firebaseio.com",
    projectId: "real-time-database-8ca56",
    storageBucket: "real-time-database-8ca56.firebasestorage.app",
    messagingSenderId: "395187705387",
    appId: "1:395187705387:web:c47ff0c77a3b963d6afc6e",
    measurementId: "G-48E6KVHVV4"
  };
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getDatabase(app)



window.sendMessage = (){
    const username = document.getElementById('username').value ;
    const message = document.getElementById('message').value ;

    if(username === ""  || message === "") return
 
    push(ref(db, "messages"),{
    name : username,
    text : message
   });

   document.getElementById('message').value = "" ;  // clear input

};

//Function to listen for new messages

onChildAdded(ref(db , "messages") ,function(snapshot){
const data = snapshot.val()
let msgBox = document.getElementById('messages') .value ;
let msgElement =document.createElement('p')
msgElement.textContent = data.name +" :  " + data.text;

msgBox.TopScroll = msgBox.HeightScroll

})