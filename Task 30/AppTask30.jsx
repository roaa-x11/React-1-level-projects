import LoginStatus from "./LoginStatus";
import ProductList from "./ProductList";
import laptop from "../assets/laptop.jpg";
import headphones from "../assets/headphones.jpg";
import keyboard from "../assets/keyboard.jpg";
import mouse from "../assets/mouse.jpg";
import monitor from "../assets/monitor.jpg";
import webcam from "../assets/webcam.jpg";
import TaskManager from "./TaskManager";
import TodoList from "./TodoList";
import CounterTask from "./CounterTask";
import PageTitleUpdater from "./PageTitleUpdater";

const products = [
  { id: 1, name: "Laptop", price: 25000, description: "15.6 inch, 16 GB RAM, 512 GB SSD", inStock: true, image: laptop },
  { id: 2, name: "Headphones", price: 1200, description: "Wireless, noise cancelling", inStock: true, image: headphones },
  { id: 3, name: "Keyboard", price: 850, description: "Mechanical, RGB backlit", inStock: false, image: keyboard },
  { id: 4, name: "Mouse", price: 450, description: "Wireless, ergonomic design", inStock: true, image: mouse },
  { id: 5, name: "Monitor", price: 7500, description: "27 inch, 144 Hz, Full HD", inStock: true, image: monitor },
  { id: 6, name: "Webcam", price: 980, description: "1080p, built-in microphone", inStock: false, image: webcam },
];

function AppTask30() {
  return (
    <div className="container py-4">
      <div className="section-login">
        <h1 className="mb-4 text-center">Task 30</h1>

        <div className="text-center mb-5">
          <LoginStatus />
          <LoginStatus name="jana" isLoggedIn={true} />
        </div>
      </div>

    
      <h2 className="mb-3 mt-5">Products</h2>
      {/**if empty array ==> No products available message */}
     {/*<ProductList products={[]} />   for test*/}
      
  {/**if products array  ==> we can see the products */}
       <ProductList products={products} />
       <TaskManager/>

       <TodoList/>
       <CounterTask/>
       <PageTitleUpdater/>
    </div>

  );
}

export default AppTask30;