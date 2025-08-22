
function ProfessorInformation({id, name, email}: {
    id : string;
    name : string;
    email : string;
}) {
     return (
    <div>
    <h1> Professor Information</h1>
    
    <p> Name : {name} </p>
    <p>Email: {email}</p>
    
    <p>Professor  Id : {id}</p>
    </div>
    )
}


export default ProfessorInformation;
