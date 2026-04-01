import { Routes, Route } from "react-router-dom";
import './App.css'
import Header from './layout/header';
import BookPage from "./components/Layout";


function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<></>} />
        <Route path="/books" element={<BookPage />} />
      </Routes>
    </>
  )
}

export default App
