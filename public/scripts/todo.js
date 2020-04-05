//Initialize variables
let toDoArray = [];
let distractionArray = [];
const newItemPlaceholder = 'Enter a brief description';
const sessionsPlaceholder = 'Estimated Pomodoros to complete';
const newTaskInput = $('input[name="newItem"]');
const sessionsInput = $('input[name="sessions"]');
const newDistractionInput = $('input[name="newDistraction"]');
const endToDoList = document.getElementById('endToDoList');
const endDistractionList = document.getElementById('endDistractionList');

//Builds invididual distraction list HTML line
function buildDistractionLine(distraction) {
    const htmlString = `<div id="disctractions" class="row">
                            <div class="col-xs-11">
                                <p id="item">&bull; ${distraction}</p>
                            </div>
                            <div class="col-xs">
                                <input id="complete" type="checkbox">
                            </div>
                        </div>
                        `;
    return htmlString;
}

//Builds individual todo list HTML line
function buildToDoLine(item, sessions) {
    const htmlString = `<div id="toDoItem" class="row">
                            <div class="col-xs-8">
                                <p id="item">&bull; ${item}</p>
                            </div>
                            <div class="col-xs-3">
                                <p id="pomodorosComplete">${sessions}</p>
                            </div>
                            <div class="col-xs">
                                <input id="complete" type="checkbox">
                            </div>
                        </div>
                        `;
    return htmlString;
}

//Clears the modal text inputs on cancel/close to default placeholder values
function clearModalFields() {
    newTaskInput.val(newItemPlaceholder);
    sessionsInput.val(sessionsPlaceholder);
    newDistractionInput.val(newItemPlaceholder);
}

//Repopulates todo list and distractions list from cookie data
function repopulateLists() {

}

//Saves new distraction item
function saveNewDistraction() {
    let distraction = newDistractionInput;
    distraction = distraction.val();

    //Add distraction to distraction list array
    const newDistractionItem = {
        'distraction': distraction,
        'complete': false
    };

    //Add item to distraction list HTML
    const newLine = buildDistractionLine(distraction);
    endDistractionList.insertAdjacentHTML('beforebegin', newLine);

    //Clear modal fields
    clearModalFields();
}

//Saves new todo list task
function saveNewToDoItem() {
    //Read values from modal
    let newItem = newTaskInput;
    let sessions = sessionsInput;
    newItem = newItem.val();
    sessions = sessions.val();

    //Add item and sessions to todo list array
    const newToDoItem = {
        'task': newItem,
        'sessions': sessions,
        'complete': false
    };
    toDoArray.push(newToDoItem);

    //Add item to todo list HTML
    const newLine = buildToDoLine(newItem, sessions);
    endToDoList.insertAdjacentHTML('beforebegin', newLine);

    //Clear modal fields
    clearModalFields();
}

//Listens for click on a modal input field
$('.modal-input-field').click(function () {
    $(this).val('');
});

//Prevents inadvertent page refresh
//TODO: add a dialog box that allows user to avoid a refresh or asks to confirm
