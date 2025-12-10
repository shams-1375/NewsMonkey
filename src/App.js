import './App.css';
import React from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

// export default class App extends Component {

const App = () => {
  const pageSize = 10;
  const yourCountry = "us";
  const q = " ";

  // render() {

  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route exact path="/" element={<News key="general" pageSize={pageSize} country={yourCountry} category="general" q={q} />} />
          <Route exact path="/business" element={<News key="business" pageSize={pageSize} country={yourCountry} category="business" q={q} />} />
          <Route exact path="/entertainment" element={<News key="entertainment" pageSize={pageSize} country={yourCountry} category="entertainment" q={q} />} />
          <Route exact path="/general" element={<News key="general" pageSize={pageSize} country={yourCountry} category="general" q={q} />} />
          <Route exact path="/health" element={<News key="health" pageSize={pageSize} country={yourCountry} category="health" q={q} />} />
          <Route exact path="/science" element={<News key="science" pageSize={pageSize} country={yourCountry} category="science" q={q} />} />
          <Route exact path="/sports" element={<News key="sports" pageSize={pageSize} country={yourCountry} category="sports" q={q} />} />
          <Route exact path="/technology" element={<News key="technology" pageSize={pageSize} country={yourCountry} category="technology" q={q} />} />
        </Routes>
      </Router>
    </div>
  )
}

// }
// }

export default App;