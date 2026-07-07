const api="http://localhost:3000/users";

let allUsers=[];

async function loadUsers(){

    const response=await fetch(api);

    allUsers=await response.json();

    displayUsers(allUsers);

}

function displayUsers(users){

    const list=document.getElementById("users");

    list.innerHTML="";

    users.forEach(user=>{

        list.innerHTML+=`

        <div class="user">

            <span>${user.name}</span>

            <div class="actions">

                <button onclick="editUser(${user.id},'${user.name}')">
                Edit
                </button>

                <button onclick="deleteUser(${user.id})">
                Delete
                </button>

            </div>

        </div>

        `;

    });

}

async function addUser(){

    try{

        const name=document.getElementById("name").value;

        if(name===""){

            alert("Please enter a name");

            return;

        }

        await fetch(api,{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({name})

        });

        document.getElementById("name").value="";

        loadUsers();

    }

    catch(error){

        alert("Something went wrong.");

    }

}

async function deleteUser(id){

    if(!confirm("Delete this user?")){

        return;

    }

    await fetch(api+"/"+id,{

        method:"DELETE"

    });

    loadUsers();

}

async function editUser(id,currentName){

    const newName=prompt("Enter New Name",currentName);

    if(!newName){

        return;

    }

    await fetch(api+"/"+id,{

        method:"PUT",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            name:newName

        })

    });

    loadUsers();

}

function searchUser(){

    const text=document.getElementById("search").value.toLowerCase();

    const filtered=allUsers.filter(user=>

        user.name.toLowerCase().includes(text)

    );

    displayUsers(filtered);

}

loadUsers();