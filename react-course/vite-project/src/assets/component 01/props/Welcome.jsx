// function Welcome(props){
//     return <>
//     <h1>welcome guys {props.name}</h1>
//     </>
// }
// export default Welcome

function Welcome({name,course,age}){
    return <>
    <h1>welcome guys {name}</h1>
    <h2>course {course}</h2>
    <h3>age {age}</h3>
    </>
}
export default Welcome