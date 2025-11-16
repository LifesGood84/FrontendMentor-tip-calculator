import './scss/style.scss'

const htmlBill = document.querySelector('#bill-input')
const htmlTipButtons = document.querySelectorAll('.tip__button');
const htmlNumberOfPeople = document.querySelector('#people-input');
const htmlCustomTip = document.querySelector('.tip__custom')
const htmlTipPerPerson = document.querySelector('#tip-per-person');
const htmlTotalPerPerson = document.querySelector('#total-per-person');
const htmlResetButton = document.querySelector('#reset-button');
const htmlPeopleDiv = document.querySelector('.input.people');


let billValue;
let tipValue;
let numberOfPeopleValue;
let outputTipAmount;
let outputTotal;

// 1.1 PREVENT NEGATIVE VALUES IN BILL
htmlBill.onkeydown = function(e) {
    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
        e.preventDefault();
    };
}

// 1.2 CONVERT E.G 000.012 --> 0.012 ON USER INTERFACE
htmlBill.addEventListener('blur', function() {
    htmlBill.value = parseFloat(htmlBill.value);
})
    
// 1.3 CAPTURE BILL VALUE    
htmlBill.addEventListener('input', function() {
    billValue = Number(htmlBill.value);
    validateData();
})


// 2 CAPTURE TIP VALUE
htmlTipButtons.forEach(htmlButton => {

    htmlButton.addEventListener('click', function() {
        tipValue = parseFloat(htmlButton.textContent) / 100;   
        
        // REMOVE ACTIVE BUTTON
        htmlTipButtons.forEach(button => {
            button.classList.remove('active');
        })

        htmlCustomTip.value = '';

        htmlButton.classList.add('active');

        validateData();
    })
})




// 3.1 PREVENT NEGATIVE VALUES ON CUSTOM TIP
htmlCustomTip.onkeydown = function(e) {
    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
        e.preventDefault();
    };
}

// 3.2 CAPTURE CUSTOM TIP VALUE
htmlCustomTip.addEventListener('input', function() {

        // REMOVE ACTIVE BUTTON STYLING
        htmlTipButtons.forEach(button => {
            button.classList.remove('active');
        })

    tipValue = Number(htmlCustomTip.value) / 100;
    validateData();
})


// 4.1 PREVENT NUMBER OF PEOPLE TO BE DECIMAL OR NEGATIVE NUMBER
htmlNumberOfPeople.onkeydown = function(e){
    
    if (e.key === '.' || e.key === ',' || e.key === '-' || e.key === 'e'  || e.key === 'E') {
        e.preventDefault();
    }
}

// 4.2 CONVERT E.G 005 --> 5 ON USER INTERFACE
htmlNumberOfPeople.addEventListener('blur', function() {
    htmlNumberOfPeople.value = parseInt(htmlNumberOfPeople.value);
})

// 4.3 CAPTURE NUMBER OF PEOPLE
htmlNumberOfPeople.addEventListener('input', function() {
    numberOfPeopleValue = Number(htmlNumberOfPeople.value);
    console.log(numberOfPeopleValue);
    validateData();
})

function validateData() {

    // DISABLE RESET BUTTON
    htmlResetButton.disabled = true;
    htmlResetButton.classList.remove('active')

    console.log(`bill --> ${billValue}`);
    console.log(`tip --> ${tipValue}`);
    console.log(`number of people --> ${numberOfPeopleValue}`);

    // SCENARIO 1 --> 0 NUMBER OF PEOPLE
    if (numberOfPeopleValue === 0) {
        htmlTipPerPerson.textContent = `$0.00`;
        htmlTotalPerPerson.textContent = `$0.00`;

        // APPLY VISUAL STYLES
        htmlPeopleDiv.classList.add('error-message');
        htmlNumberOfPeople.classList.add('error-outline');

        // if number of people = 0 and other 2 values selected activate reset button
        if(billValue > 0 && tipValue > 0) {
            htmlResetButton.disabled = false;
            htmlResetButton.classList.add('active')
        }

        return;
    }

    // SCENARIO 2 --> AT LEAST 1 VALUE UNDEFINED
    if (typeof billValue === 'undefined' || typeof tipValue === 'undefined' || 
        typeof numberOfPeopleValue === 'undefined') {
        console.log('*** AT LEAST 1 VALUE NOT DEFINED ***');
        // CLEAR VISUAL ERROR ALERTS IF THEY EXIST
        htmlPeopleDiv.classList.remove('error-message');
        htmlNumberOfPeople.classList.remove('error-outline');
        return;
    }

    // SCENARIO 3 --> ALL VALUES CAPTURED PROCEED TO CALCULATIONS
    console.log('ALL VALUES CAPTURED')
    // CLEAR VISUAL ERROR ALERTS IF THEY EXIST
    htmlPeopleDiv.classList.remove('error-message');
    htmlNumberOfPeople.classList.remove('error-outline');

    makeCalculation();
}


function makeCalculation() {    

    outputTipAmount = ((billValue * tipValue) / numberOfPeopleValue).toFixed(2);
    outputTotal = ((billValue * tipValue + billValue) / numberOfPeopleValue).toFixed(2);

    // UPDATE DOM ELEMENTS
    htmlTipPerPerson.textContent = `$${outputTipAmount}`;
    htmlTotalPerPerson.textContent = `$${outputTotal}`;

    // ACTIVATE RESET BUTTON
    htmlResetButton.disabled = false;
    htmlResetButton.classList.add('active')
}


htmlResetButton.addEventListener('click', function() {
    // RESET VARIABLES
    billValue = undefined;
    tipValue = undefined;
    numberOfPeopleValue = undefined;
    outputTipAmount = undefined;
    outputTotal = undefined;

    // CLEAR DOM ELEMENTS
    htmlBill.value = '';
    htmlNumberOfPeople.value = '';
    htmlCustomTip.value = '';
    // htmlNumberOfPeople.classList.add('.error-outline')

    // CLEAR VISUAL ERROR ALERTS
    htmlPeopleDiv.classList.remove('error-message');
    htmlNumberOfPeople.classList.remove('error-outline');

    // APPLY DEFAULT OUTPUT VALUES
    htmlTipPerPerson.textContent = `$0.00`;
    htmlTotalPerPerson.textContent = `$0.00`;

    // DISABLE RESET BUTTON
    htmlResetButton.disabled = true;
    htmlResetButton.classList.remove('active');

    // REMOVE ACTIVE BUTTON STYLING
    htmlTipButtons.forEach(button => {
        button.classList.remove('active');
    })


})

// DISABLE RESET BUTTON
htmlResetButton.disabled = true;





