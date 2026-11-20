const User = () => {

  const data= {
    name:"meowwww",
    age:"32",
    isAdmin:false, 
    theme:"dark",
  };
  return (
  <>
  <h1> Name: {data.name}</h1>
  <p>Age: {data.age}</p>
  </>
  );
};

const Book = (props) => {
  return (
    <>
    <h1>Book Name: {props.name}</h1>
    <h2>Price: {props.price}</h2>
    <h3>Author: {props.author}</h3>
    </>
  );
};


function App(){
  const bookdata =[{
    name:"The Great Gatsby",
    price:"$10.99",
    author:"F. Scott Fitzgerald"
  },
  {
    name:"To Kill a Mockingbird",
    price:"$12.99",
    author:"Harper Lee"
  }]
  return (
    <div>
      <h1> welcome to react</h1>
      <User />
      <Book {...bookdata[0]} />
      <Book {...bookdata[1]} />
    </div>
  );
}

export default App;