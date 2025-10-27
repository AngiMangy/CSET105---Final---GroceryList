// Variables
const list = document.getElementById("groceryList")
const itemInput = document.getElementById("itemInput")


// Add Item on Enter
itemInput.addEventListener(`keydown`, function(event) {
    if(event.key === 'Enter'){
        addItem();
        resetInput();
        console.log("enter pressed");
    }
})

function addItem(){
    const item = itemInput.value.trim();

    if (item === "") return;

    let li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
    
    // purchase detection
    li.addEventListener('click', function() {
        li.classList.toggle('purchased')
    }),
    console.log("Added Item");

}

function resetInput() {
    itemInput.value = '';
    itemInput.focus();
}

// Filter Buttons
function showPurchased() {
    let items = list.querySelectorAll('li')
    items.forEach(li => {
        li.style.display = li.classList.contains('purchased') ? '' : 'none'
    })
    console.log("Showing Purchased Items")
}

function showUnpurchased() {
    let items = list.querySelectorAll('li')
    items.forEach(li => {
        li.style.display = li.classList.contains('purchased') ? 'none' : ''
    })
    console.log("Showing Unpurchased Items")
}

function showAll() {
    let items = list.querySelectorAll('li')
    items.forEach(li => {
        li.style.display = ''
    })
    console.log("Showing the full list")
}
