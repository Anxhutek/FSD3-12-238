function MyButton() {
  const handleClick = () => {
    console.log("Button clicked");
  };

  return (
    <div>
      <p>Click the button</p>
      <button type="button" onClick={handleClick}>Click me!</button>
    </div>
  );
}
 
export default MyButton;
