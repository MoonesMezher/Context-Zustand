import { useContext } from "react"
import { CounterContext } from "../context/CounterContext"
import { LanguageContext } from "../context/LanguageContext";
import MyComponent from "../external/Spring";
import Basic from "../external/Formik";
import { DatePicker } from "antd";
import Step2 from "../external/Chart";
import Slider from "../external/Slider";
import { toast, Toaster } from "sonner";

const Home = () => {
  const { count, setCount } = useContext(CounterContext);
  const { lang, setLang, toggleLanguage } = useContext(LanguageContext);

  return (
    <div>
      {/* <button onClick={() => setCount(count + 1)}>+</button>
      <h2>{count}</h2>
      <button onClick={toggleLanguage}>Lang</button>
      <h3>{lang}</h3> */}
      {/* <MyComponent/>
      <Basic/> */}
      {/* <DatePicker />
      <Step2/> */}
      <Slider/>

      <Toaster duration={1000} position={"top-right"} theme="dark" />
      <button onClick={() => toast.error('My first toast', {
  description: 'Monday, January 3rd at 6:00pm',
})}>
        Give me a toast
      </button>
    </div>
  )
}

export default Home