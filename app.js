// var amountInput = document.getElementById("amount");
// var dispensebtn = document.getElementById("dispenseBtn");
// var message = document.getElementById("message");
// var notesList = document.getElementById("notesList");
// var totalNotesDiv = document.getElementById("totalNotes");

// dispensebtn.addEventListener("click", function() {
//     var amount = Number(amountInput.value);
//     startATM(amount);
// });

// function startATM(amount) {
//     notesList.innerHTML = "";
//     totalNotesDiv.innerHTML = "";
//     message.textContent = "";

//     if(amount <= 0 || isNaN(amount)) {
//         message.textContent = "Please enter a valid amount!";
//         return;
//     }

//     if(amount % 10 !== 0) {
//         message.textContent = "Amount must be of 10!";
//         return;
//     }
    
//     var notesResult = calculateNotes(amount);

//     if(notesResult === null) {
//         message.textContent = "Cannot dispense exact amount with available notes!";
//     }

//     else {
//         renderResult(notesResult);
//     }
// }

// function calculateNotes(amount) {
//     var notes = [5000, 1000, 500, 100, 50, 20, 10];
//     var counts = {};
//     var total = 0;
//     var reserve = 0;
//     if(amount > 400){
//         reserve = 400;
//     }
//     var main = amount - reserve;

//     for(var i = 0; i < notes.length; i++) {
//         counts[notes[i]] = Math.floor(main / notes[i]);
//         main = main % notes[i];
//     }

//     var tail = reserve + main;

//     for(var i = notes.length - 1; i >= 0; i--) {
//         var note = notes[i];
//         if(note <= 100) {
//             var extra = Math.floor(tail / note);
//             counts[note] += extra;
//             tail = tail % note;
//         }
//     }

//     var checkTotal = 0;

//     for(var i = 0; i < notes.length; i++) {
//         checkTotal += counts[notes[i]] * notes[i];
//     }

//     if(checkTotal !== amount) {
//         return null;
//     }
//     return counts;
// }

// function renderResult(counts) {
//     var notes = [5000, 1000, 500, 100, 50, 20, 10];
//     var totalNotes = 0;
//     notesList.innerHTML = "";

//     for(var i = 0; i < notes.length; i++) {
//         var note = notes[i];
//         var count = counts[note];
//         totalNotes += count;

//         var li = document.createElement("li");
//         li.textContent = note + ": " + count;
//         notesList.appendChild(li);
//     }

//     totalNotesDiv.textContent = "Total notes: " + totalNotes;
// }


















var dispenseBtn = document.getElementById("dispenseBtn");
var amountInput = document.getElementById("amount");
var message = document.getElementById("message");
var notesList = document.getElementById("notesList");
var totalNotesDiv = document.getElementById("totalNotes");

var notes = [5000, 1000, 500, 100, 50, 20, 10];

dispenseBtn.onclick = function () {
  var amount = parseInt(amountInput.value);

  if (isNaN(amount) || amount <= 0) {
    message.textContent = "Please enter a valid amount!";
    notesList.innerHTML = "";
    totalNotesDiv.textContent = "";
    return;
  }

  if (amount % 10 !== 0) {
    message.textContent = "Amount must be a multiple of 10!";
    notesList.innerHTML = "";
    totalNotesDiv.textContent = "";
    return;
  }

  message.textContent = "";

  var reserve = amount > 400 ? 400 : 0;
  var main = amount - reserve;

  var count5000 = 0, count1000 = 0, count500 = 0, count100 = 0, count50 = 0, count20 = 0, count10 = 0;

  count5000 = Math.floor(main / 5000);
  main = main % 5000;

  count1000 = Math.floor(main / 1000);
  main = main % 1000;

  count500 = Math.floor(main / 500);
  main = main % 500;

  var tail = reserve + main;

  count100 = Math.floor(tail / 100);
  tail = tail % 100;

  count50 = Math.floor(tail / 50);
  tail = tail % 50;

  count20 = Math.floor(tail / 20);
  tail = tail % 20;

  count10 = Math.floor(tail / 10);
  tail = tail % 10;

  if (tail !== 0) {
    message.textContent = "Cannot dispense the exact amount with available notes!";
    notesList.innerHTML = "";
    totalNotesDiv.textContent = "";
    return;
  }

  notesList.innerHTML = "";
  notesList.innerHTML += "<li><span>5000:</span><span>" + count5000 + "</span></li>";
  notesList.innerHTML += "<li><span>1000:</span><span>" + count1000 + "</span></li>";
  notesList.innerHTML += "<li><span>500:</span><span>" + count500 + "</span></li>";
  notesList.innerHTML += "<li><span>100:</span><span>" + count100 + "</span></li>";
  notesList.innerHTML += "<li><span>50:</span><span>" + count50 + "</span></li>";
  notesList.innerHTML += "<li><span>20:</span><span>" + count20 + "</span></li>";
  notesList.innerHTML += "<li><span>10:</span><span>" + count10 + "</span></li>";

  
  var totalNotes = count5000 + count1000 + count500 + count100 + count50 + count20 + count10;
  totalNotesDiv.textContent = "Total Notes: " + totalNotes;
};
