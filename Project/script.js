function add(){
    const toAdd = document.createElement("option");
    toAdd.innerHTML = "hi";
    const select = document.getElementById("s1");
    select.insertBefore(toAdd,select.firstChild);
  }

  function remove(){
    const select = document.getElementById("s1");
    const option = select.options[select.selectedIndex];
    option.style.color="red";
  }

  
//start of section 1
function myMove() {
  
    const elem = document.getElementById("animate");   
    let pos = 0;
   
    let id = setInterval(frame, 5);
    function frame() {
      if (pos == 350) {
        clearInterval(id);
      } else {
        pos++; 
        elem.style.top = pos + "px"; 
        elem.style.left = pos + "px"; 
      }
    }
  }
  //end of section 1

//section 2
  const myArr = ["Orange", "Banana", "Mango", "Kiwi" , "Made By Adel"];


for (const item of myArr) {
  console.log(item);
}
//end of section 2


//section 3
document.addEventListener("DOMContentLoaded", function() {
    const paragraph = document.querySelector("p1");
    if (paragraph) {
      paragraph.style.backgroundColor = "blue";
    }
  });

  document.addEventListener("DOMContentLoaded", function(){
    const nodeList = document.querySelectorAll("p3");
    for (let i = 0; i < nodeList.length; i++) {
        nodeList[i].style.backgroundColor = "red";
    }
});
//end of section 3 


//section 4 

function myFunction() {
    // Get the value of the input field with id="numb"
    let x = document.getElementById("numb").value;
    // If x is Not a Number or less than one or greater than 10
    let text;
    if (isNaN(x) || x < 1 || x > 10) {
      text = "Input not valid";
    } else {
      text = "Input OK";
    }
    document.getElementById("demo").innerHTML = text;
  }

  //end of section 4 


  //section5 
  document.addEventListener("DOMContentLoaded", function(){
  document.getElementById("myBtn").addEventListener("click", myFunction);
  function myFunction() {
    alert ("Hello World!");
  }
});
  //end of section 5



  //section 6
function handleBulbSwitch(command)
{ if (command === "ON")
        {
            turnOn();
        }
        else 
        {
            turnOff();
        }
}
function turnOn()
{ 
    document.querySelector('#bulbImage')
    .src = 'images/bulb-on.png';
    document.querySelector("#switchBtn")
    .value = "OFF";
}
function turnOff()
{ 
    document.getElementById("bulbImage")
    .src = 'images/bulb-off.png';
    // document.querySelector("#bulbImage").src = 'images/bulb-off.png';
    document.querySelector("#switchBtn")
    .value = "ON";
}
//end of section 6


//section 7
function handleCompute()
{
let n1 = document.getElementById("num1");
let n2 = document.getElementById("num2");
let resul = document.getElementById("result");
let res = 0 ;
let op = document.querySelector("#operation").value;
   
   if (op == "+")
    {
    res =  parseInt(n1.value) +parseInt(n2.value);
    resul.innerHTML = res;
    }

}
//end of section 7


//section8 

document.addEventListener("DOMContentLoaded", function () {
    let language = document.getElementById("language");
    let given = document.getElementById("userinput");
    let paragraphs = document.getElementsByTagName("p");

    window.changeLanguage = function () {
        language.innerHTML = given.value;
    };

    window.changeColor = function (color) {
        for (let i = 0; i < paragraphs.length; i++) {
            paragraphs[i].style.color = color;
        }
    };
});

//end of section 8

//section 10
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('userForm');
    const tableBody = document.getElementById('userTable').querySelector('tbody');
    const addCityBtn = document.getElementById('addCity');
    const newCityInput = document.getElementById('newCity');
    const citySelect = document.getElementById('city');
    const deleteTopBtn = document.getElementById('deleteTop');
    const deleteBottomBtn = document.getElementById('deleteBottom');

    form.addEventListener('submit', function(event) {
      event.preventDefault();

      const firstName = document.getElementById('firstName').value.trim();
      const lastName = document.getElementById('lastName').value.trim();
      const city = citySelect.value;
      const insertAtTop = document.getElementById('insertTop').checked;

      const newRow = document.createElement('tr');
      newRow.innerHTML = `<td>${firstName}</td><td>${lastName}</td><td>${city}</td>`;

      if (insertAtTop && tableBody.firstChild) {
        tableBody.insertBefore(newRow, tableBody.firstChild);
      } else {
        tableBody.appendChild(newRow);
      }

      form.reset();
    });

    addCityBtn.addEventListener('click', function() {
      const newCity = newCityInput.value.trim();
      if (newCity) {
        const option = document.createElement('option');
        option.value = newCity;
        option.textContent = newCity;
        citySelect.appendChild(option);
        newCityInput.value = '';
      }
    });

    deleteTopBtn.addEventListener('click', function() {
      if (tableBody.firstChild) {
        tableBody.removeChild(tableBody.firstChild);
      }
    });

    deleteBottomBtn.addEventListener('click', function() {
      if (tableBody.lastChild) {
        tableBody.removeChild(tableBody.lastChild);
      }
    });
  });
//end of section 10








//final table 

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('rowForm2');
  const tableBody = document.getElementById('dataTable2').querySelector('tbody');
  const addCityBtn = document.getElementById('addCityBtn2');
  const newCityInput = document.getElementById('newCityName2');
  const citySelect = document.getElementById('citySelect2');
  const cityMgmtSelect = document.getElementById('cityMgmtSelect2');
  const deleteCityBtn = document.getElementById('deleteCityBtn2');
  const deleteTopBtn = document.getElementById('deleteTopRow2');
  const deleteBottomBtn = document.getElementById('deleteBottomRow2');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const firstName = document.getElementById('firstName2').value.trim();
    const lastName = document.getElementById('lastName2').value.trim();
    const city = citySelect.value;

    if (!firstName || !lastName || !city) return;

    const newRow = document.createElement('tr');
    newRow.innerHTML = `
      <td>${firstName}</td>
      <td>${lastName}</td>
      <td>${city}</td>
      <td><button class="deleteRowBtn">Delete</button></td>
    `;
    tableBody.appendChild(newRow);
    form.reset();
  });

  addCityBtn.addEventListener('click', function () {
    const newCity = newCityInput.value.trim();
    if (newCity) {
      const option1 = document.createElement('option');
      option1.value = newCity;
      option1.textContent = newCity;
      citySelect.appendChild(option1);

      const option2 = document.createElement('option');
      option2.value = newCity;
      option2.textContent = newCity;
      cityMgmtSelect.appendChild(option2);

      newCityInput.value = '';
    }
  });

  cityMgmtSelect.addEventListener('change', function () {
    deleteCityBtn.disabled = !cityMgmtSelect.value;
  });

  deleteCityBtn.addEventListener('click', function () {
    const selectedValue = cityMgmtSelect.value;
    if (!selectedValue) return;

    // Remove from both selects
    Array.from(citySelect.options).forEach(opt => {
      if (opt.value === selectedValue) opt.remove();
    });

    Array.from(cityMgmtSelect.options).forEach(opt => {
      if (opt.value === selectedValue) opt.remove();
    });

    deleteCityBtn.disabled = true;
  });

  deleteTopBtn.addEventListener('click', function () {
    if (tableBody.firstChild) {
      tableBody.removeChild(tableBody.firstChild);
    }
  });

  deleteBottomBtn.addEventListener('click', function () {
    if (tableBody.lastChild) {
      tableBody.removeChild(tableBody.lastChild);
    }
  });

  // Delegate deletion for each row
  tableBody.addEventListener('click', function (e) {
    if (e.target.classList.contains('deleteRowBtn')) {
      e.target.closest('tr').remove();
    }
  });
});


///extra discoooooo yayyyyy
 let discoInterval;
    let toggle = false;

    function startDisco() {
      if (discoInterval) return; // prevent multiple intervals

      const color1 = '#ff0000';
      const color2 = '#0000ff';

      discoInterval = setInterval(() => {
        document.body.style.backgroundColor = toggle ? color1 : color2;
        toggle = !toggle;
      }, 500);
    }