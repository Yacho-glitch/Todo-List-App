let listOutput = document.querySelector('.list');
let submitUpdate = 0;
let submitDelete = 0;
let numberClick = 0;

let editingTask = null;

const deleteFun = (btn) => {
    btn.closest('.output').remove();
    numberClick--;
}

const updateFun = (btn) => {
    let taskDiv = btn.closest('.output');
    let textEl = taskDiv.querySelector('h4');
    let inputField = document.getElementById('inputField');
    let addBtn = document.getElementById('submitAdd');

    inputField.value = textEl.textContent;
    inputField.focus();

    editingTask = taskDiv;
    addBtn.textContent = "Save";

}

document.getElementById('submitAdd').addEventListener('click', function() {
    let inputField = document.getElementById('inputField');
    let addBtn = document.getElementById('submitAdd');


    if (inputField.value.trim() == "") {
        inputField.focus(); // Focus on input if has no data or empty
        return;

    } 
    if (editingTask) {
        let textEl = editingTask.querySelector('h4');
        textEl.textContent = inputField.value.trim();
        editingTask = null;
        addBtn.textContent = "Add";
        inputField.value = "";
        return;
    }


    listOutput.innerHTML += `
             <div class="output">
                 <h4>${inputField.value}</h4>
                 <div class="changeBtn">
                     <button id="${submitUpdate}" onclick="updateFun(this)" type="submit">Update</button>
                     <button id="${submitDelete}" onclick="deleteFun(this)" type="submit">Delete</button>
                 </div>
             </div>
    `;

    inputField.value = "";
    numberClick++;
    submitUpdate++;
    submitDelete++;

    // } else {
    //     listOutput.innerHTML += `
    //         <div class="output">
    //             <h4>${inputField.value}</h4>
    //             <input type="text" class="updateInput" value="${inputField.value}" style="display: none;">
    //             <div class="changeBtn">
    //                 <button id="${submitUpdate}" onclick="updateFun(this)" type="submit">Update</button>
    //                 <button id="${submitDelete}" onclick="deleteFun(this)" type="submit">Delete</button>
    //             </div>
    //         </div>
    //         `;
    // }
    // inputField.value = "";
    // numberClick++;
    // submitUpdate++;
    // submitDelete++;

    // // console.log(numberClick);
    // console.log(numberClick + " | " + " | " + submitDelete);
});

