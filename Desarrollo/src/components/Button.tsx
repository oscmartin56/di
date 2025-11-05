interface UserData{
    nameLog:string,
    nameNoLog:string,
    age:number,
    isActive:boolean
}



function Button(){
    let name:string = "Óscar";
    let names:string[] = ["Óscar", "María", "Erica"];
    let lastName = names.pop();
    let teachers: Map<string,string> = new Map();
    teachers.set("oscmartin56@gmail.com","Óscar");
    teachers.set("marta@gmail.com","Marta");
    teachers.set("raul@gmail.com","Óscar");

    let user:UserData = {
        nameLog: "Óscar",
        nameNoLog: "No logueado",
        age: 20,
        isActive:true
    }

    let age:number = 20;
    let price:number = 28.6;
    // let isActive:boolean = true;

    if(user.isActive){
        return <button>{user.nameLog}</button>
    }
    return <button>{user.nameNoLog}</button>

}
export default Button

