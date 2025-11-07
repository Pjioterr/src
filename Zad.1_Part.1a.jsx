// Komponent Header wyświetla nazwę kursu przekazaną przez props
const Header = (props) => {
  return (
    <h1>{props.course}</h1>
  )
}

// Komponent Part wyświetla pojedynczą część kursu i liczbę ćwiczeń
const Part = (props) => {
  return (
    <p>
      {props.part} {props.exercises}
    </p>
  )
}

// Komponent Content renderuje trzy komponenty Part z danymi przekazanymi przez props
const Content = (props) => {
  return (
    <div>
      {/* Każda część kursu przekazywana jako osobny komponent Part */}
      <Part part={props.part1} exercises={props.exercises1} />
      <Part part={props.part2} exercises={props.exercises2} />
      <Part part={props.part3} exercises={props.exercises3} />
    </div>
  )
}

// Komponent Total oblicza i wyświetla sumę wszystkich ćwiczeń
const Total = (props) => {
  return (
    <p>Number of exercises {props.exercises1 + props.exercises2 + props.exercises3}</p>
  )
}

// Główny komponent aplikacji App
const App = () => {
  // Dane kursu i jego części z przypisanymi liczbami ćwiczeń
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  // Renderowanie komponentów z przekazaniem odpowiednich danych jako props
  return (
    <div>
      {/* Przekazanie nazwy kursu do komponentu Header */}
      <Header course={course} />

      {/* Przekazanie danych o częściach kursu do komponentu Content */}
      <Content
        part1={part1} exercises1={exercises1}
        part2={part2} exercises2={exercises2}
        part3={part3} exercises3={exercises3}
      />

      {/* Przekazanie liczby ćwiczeń do komponentu Total w celu obliczenia sumy */}
      <Total
        exercises1={exercises1}
        exercises2={exercises2}
        exercises3={exercises3}
      />
    </div>
  )
}

// Eksport głównego komponentu aplikacji
export default App
