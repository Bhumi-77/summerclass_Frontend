import ProfessorInformation from "./ProfessorInformation";

function MyInformation(){
    return (<div>
        <h1>My Infromation</h1>
        <ProfessorInformation 
        id={99}
        username= {"sandhya77"}
        email={"sandhya@99"}
        name={"sandhya"}

        />
    </div>
    );
}

export default MyInformation;