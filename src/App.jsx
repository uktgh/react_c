import List from "./List.jsx";

function App() {
  const fruits = [
        {id: 1, name: "Apple", calories: 95},
        {id: 2, name: "Banana", calories: 105},
        {id: 3, name: "Cherry", calories: 50},
        {id: 4, name: "Date", calories: 282},
        {id: 5, name: "Elderberry", calories: 174}
  ];

  const vegetables = [
        {id: 1, name: "Potatoes", calories: 110},
        {id: 2, name: "Carrots", calories: 15},
        {id: 3, name: "Broccoli", calories: 25},
        {id: 4, name: "Spinach", calories: 63},
        {id: 5, name: "Kale", calories: 50}
  ];
  
  return (
    <>
      {fruits.length > 0 && <List category="Fruits" items={fruits} />}
      {vegetables.length > 0 && <List category="Vegetables" items={vegetables} />}
    </>
  );
}

export default App
