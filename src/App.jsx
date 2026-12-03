import Student from "./Student.jsx";

function App() {
  return (
    <>
      <Student name="Spongebob" age={20} isStudent={true} />
      <Student name="Patrick" age={45} isStudent={false} />
      <Student name="Squidward" age={50} isStudent={false} />
      <Student name="Sandy" age={27} isStudent={true} />
      <Student />
    </>
  );
}

export default App
