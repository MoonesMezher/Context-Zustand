import useTheme from "../store/Theme"

const Prodcuts = () => {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <div>
      <button onClick={setTheme}>Change Theme</button>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <p>{theme}</p>
    </div>
  )
}

export default Prodcuts