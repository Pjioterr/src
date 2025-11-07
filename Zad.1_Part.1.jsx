// Komponent Header przyjmuje props i wyświetla nazwę kursu jako nagłówek
const Header = (props) => {
  return (
    <h1>{props.course}</h1>
  )
}

// Komponent Content wyświetla trzy części kursu wraz z liczbą ćwiczeń dla każdej z nich
const Content = (props) => {
  return (
    <div>
      <p>{props.part1} {props.exercises1}</p>
      <p>{props.part2} {props.exercises2}</p>
      <p>{props.part3} {props.exercises3}</p>
    </div>
  )
}

// Komponent Total oblicza i wyświetla łączną liczbę ćwiczeń ze wszystkich części
const Total = (props) => {
  return (
    <p>Number of exercises {props.exercises1 + props.exercises2 + props.exercises3}</p>
  )
}

// Główny komponent aplikacji App
const App = () => {
  // Definicje danych kursu i jego części
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  // Renderowanie komponentów z przekazaniem odpowiednich propsów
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
