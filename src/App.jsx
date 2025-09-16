import "./App.css";
import Navigation from "./components/navigation/Navigation";
import Contact from "./components/ContactHeader/Contact";
import ContactForm from "./components/ContactForm/ContactForm";
function App() {
  return (
    <div>
      <Navigation />
      <main className="main_container">
        <Contact />
        <ContactForm />
      </main>
    </div>
  );
}

export default App;
