import './App.css'


export default function Student(props){
    // console.log(props)
    const {name, age, dept} = props;
    return (
        <div className="student">
            <h4>Name : {name}</h4>
            <p>Age : {age}</p>
            <p>Department : {dept}</p>
        </div>
    );
}