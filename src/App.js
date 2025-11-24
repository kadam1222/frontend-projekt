import './App.css';
import Header from './components/header';
import 'bootstrap/dist/css/bootstrap.min.css'
import Filters from './components/filter';
import Fooldal from './components/fooldal';

function App() {
  return (
    <>
    <Header />
    <div style={{display:"flex"}}>
    <Filters />
    <Fooldal/>
    
    </div>
    </>

  );
}

export default App;
