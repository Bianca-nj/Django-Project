const numbers = [2,4,6,8,10]

const results = numbers.map ((number) => {
    return number;
})
console.log(results)

// =========================
const patients = [
    {id: 1, name: 'Andrew Wanjiku'},
    {id: 1, name: 'Stephen Bolo'},
    {id: 1, name: 'Grace Peters'},
]

const patientNames = patients.map((patient) =>{
    return patient.name
})


//==================
const Hospatients = [
    {id: 1, name: 'Andrew Wanjiku'},
    {id: 1, name: 'Stephen Bolo'},
    {id: 1, name: 'Grace Peters'},
]

const grace = Hospatients.filter((patient) =>{
    return patient.name === 'Grace Peters'
})

const namePatient = patients.map((patient)=>{
    return <p key={patient.id}> {patient.name}</p>
})

//=================
const numerals = [10,15,25,35]

const resalts = numerals.filter((number) =>{
    return number > 20;
})

// output
[25.23]