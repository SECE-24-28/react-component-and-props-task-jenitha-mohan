import Welcome from "./assets/component 01/props/Welcome.jsx";
import Student from "./assets/component 01/Student.jsx";
import StudentClass from "./assets/component 01/StudentClass.jsx";
import Jsxex from "./assets/jsxconcept/jsxex.jsx";

function App() {
  return (
    <>
    <Student title="react" />
  <StudentClass/>
  <Jsxex name="jeni"/>
  <Welcome name="jeni" course="cse" age={19}/>
  </>
  
  );
}

export default App
