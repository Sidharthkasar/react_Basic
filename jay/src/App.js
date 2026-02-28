import Button from "./components/button";
import Card from "./components/card";
import Timer from "./components/hooks/useEffect";
import Counter from "./components/hooks/useState";
import ChildComponent from "./components/props";
import UseContext1 from "./components/hooks/useContext";
import UseCallbackDemo from "./components/hooks/useCallback";
import UseMemoDemo from "./components/hooks/useMemo";
import LifeCycleDemo from "./components/lifeCylcle";
import EventHandling from "./components/eventHandling";
import FormValidation from "./components/formValidation";
import ConditionalExample from "./components/conditional";
import UserList from "./list";
import Css from "./components/style";
function App() {
  return (
    <div>
      {/* <Button />
      <br /><br />
      
      <Counter />
      <Timer />
      <ChildComponent name="Sara" age={30} />
      <UseContext1/>
      <UseCallbackDemo/>
      <UseMemoDemo/>
      <LifeCycleDemo/>
      <EventHandling/>
      <FormValidation/>*/}
      <Card isActive={true} />
      <Card isActive={false} /> 
      <ConditionalExample/>
      <UserList />
      <Css/>
    </div>
  );
}

export default App;
