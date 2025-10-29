import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import pizzaData from "./data"

function App() {
    return (
        <div className="container">
            <Header />
            <Menu />
            <Footer />
        </div>
    )
}

function Header() {
    return (
        <header className="header">
            <h1>Fast React Pizza Co.</h1>
        </header>
    )
}

function Menu() {
    const pizzas = pizzaData;
    const numPizzas = pizzas.length

    return <main className="menu">
        <h2>Our menu</h2>
        {numPizzas > 0 ? (
        <>
        <p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All from our stone oven, all organic, all delicious.
        </p>

        <ul className="pizzas">
            {pizzaData.map(pizza => (
                <Pizza pizzaObj ={pizza} key={pizza.name}/>
            ))}
        </ul>
        </>
        ): (
            <p>We're still working on our menu. Please come back later :)</p>
        )}

        {/* <Pizza name='Pizza Spinaci' ingredients='Tomato, Mozarella, spinach, and ricotta cheese' photoName='pizzas/spinaci.jpg' price={10}/>
        <Pizza name='Pizza Funghi' ingredients = 'Tomato, Mushrooms' price={12} photoName='pizzas/funghi.jpg'/> */}
    </main>
}


function Pizza({pizzaObj}) {

    // if (pizzaObj.soldOut) return null;
 
    return (
        <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
            <img src={pizzaObj.photoName} alt={pizzaObj.name} />
            <div>
            <h3>{pizzaObj.name}</h3>
            {/* <p>{pizzaData.ingredients}</p> */}
            <p>{pizzaObj.ingredients}</p>
            <span>{pizzaObj.soldOut ? "Sold Out" : pizzaObj.price}</span>
            </div>
        </li>
    )
}


function Footer() {
    const hour = new Date().getHours();
    const openHour = 12;
    const closeHour = 22;
    const isOpen = hour >= openHour && hour <= closeHour

    console.log(isOpen);


    // if (openHour >= hour && hour <= closeHour) {
    //     alert("We're currently open!")
    // }
    // else (
    //     alert("We're currently closed!")
    // )

    return (
        <footer className="footer">
           {isOpen ? (
            <Order closeHour={closeHour} openHour={openHour}/>
           ) :(
            <p>We are happy to welcome you between {openHour}:00 and {closeHour}:00.</p>
           )}
        </footer>
    )
}

function Order({closeHour, openHour}) {
    return (
        <div className="order">
                <p>
                    We're open from {openHour}:00 to {closeHour}:00. Come visit us or order online.
                </p>
                <button className="btn">Order</button>
            </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);