function Button () {
    const handleClick = (e) => e.target.innerText = "Clicked";
    
    return (
        <button onClick={(e) => handleClick(e)}>Click Me</button>
    );
}  

export default Button;