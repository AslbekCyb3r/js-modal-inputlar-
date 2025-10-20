



function save() {


    let firstname = document.getElementById('firstname').value
    let lastname = document.getElementById('lastname').value
    let city = document.getElementById('city').value
    let birthday = document.getElementById('birthday').value
    let data = document.getElementById('data').value
    let group = document.getElementById('group').value

    let arr = JSON.parse(localStorage.getItem('info'))

    if (arr === null) {
        arr = []
    }
    let obj = {
        firstname: firstname,
        lastname: lastname,
        city: city,
        birthday: birthday,
        group: group
    }
    arr.push(obj)
    localStorage.setItem('info', JSON.stringify(arr))
    document.getElementById('firstname').value = ''
    document.getElementById('lastname').value = ''
    document.getElementById('city').value = ''
    document.getElementById('birthday').value = ''
    document.getElementById('group').value = ''

    drawtable()


}

function drawtable() {
    let data = document.getElementById('data');
    let arr = JSON.parse(localStorage.getItem('info'))

    data.innerHTML = ''

    arr.forEach((items, index) => {
        data.innerHTML += `
               <tr class="bg-blue-500 text-white border-b  dark:border-gray-700 dark:hover:bg-gray-600 items-center hover:bg-gray-500">
                <th class="px-4 py-2">${index + 1}</th>
                <th class="px-4 py-2">${items.firstname}</th>
                <th class="px-4 py-2">${items.lastname}</th>
                <th class="px-4 py-2">${items.city}</th>
                <th class="px-4 py-2">${items.birthday}</th>
                <th class="px-4 py-2">${items.group}</th>
                <th class="px-4 py-2">
       <button onclick="edit()"class="bg-green-500 text-white font-bold py-2 px-4 rounded transform transition duration-300 hover:scale-105 hover:-translate-y-1">
             Edit
        </button>

            <button onclick="deleteitem()" class="bg-red-500 text-white font-bold py-2 px-4 rounded transform transition duration-300 hover:scale-105 hover:-translate-y-1">
                Delete
            </button>


                </th>


            </tr>
    `;
    });

}

drawtable()

function searching() {
    let search = document.getElementById('search').value.toLowerCase();
    let data = document.getElementById('data');
    data.innerHTML = ''

    let table = JSON.parse(localStorage.getItem('info'));
    table.forEach((items, index) => {
        if (

            items.firstname.toLowerCase().includes(search) ||
            items.lastname.toLowerCase().includes(search) ||
            items.city.toLowerCase().includes(search) ||
            items.birthday.toLowerCase().includes(search) ||
            items.group.toLowerCase().includes(search)




        ) {

            data.innerHTML += `
               <tr class="bg-blue-500 text-white border-b  dark:border-gray-700 dark:hover:bg-gray-600 items-center hover:bg-gray-500">
                <th class="px-4 py-2">${index + 1}</th>
                <th class="px-4 py-2">${items.firstname}</th>
                <th class="px-4 py-2">${items.lastname}</th>
                <th class="px-4 py-2">${items.city}</th>
                <th class="px-4 py-2">${items.birthday}</th>
                <th class="px-4 py-2">${items.group}</th>
                
            </tr>
    `;

        }
    })
}


function deleteitem(index){
     let arr = JSON.parse(localStorage.getItem('info'))
     arr.splice(index,1)
     localStorage.setItem('info',JSON.stringify(arr))
     drawtable()
}



function edit(index){
    
}
