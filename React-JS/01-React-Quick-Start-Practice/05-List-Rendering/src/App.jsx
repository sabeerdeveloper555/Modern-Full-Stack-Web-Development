// import "./App.css";

import "./Product.css";
import { FaShoppingCart } from "react-icons/fa";

// function CourseList(){
//   const courses = ["HTML", "CSS", "JavaScript", "React"]
//   return(
//     <>
//     <h1>Course List</h1>
//     {courses.map((course)=>{
//       return <h3 key={course}>{course}</h3>
//     })}
//     </>
//   )
// }

// function StudentList() {
//   const students = [
//     { id: 101, name: "Sabeer", course: "HTML" },
//     { id: 102, name: "Ahmed", course: "CSS" },
//     { id: 103, name: "Bazil", course: "JavaScript" },
//     { id: 104, name: "Omer", course: "React" },
//   ];

//   return (
//     <div className="student-container">
//       <h1 className="student-heading">Student List</h1>
//       <div className="student-list">
//         {students.map((student) => {
//           return (
//             <div className="student-card" key={student.id}>
//               <h3 className="student-name">{student.name}</h3>
//               <p className="student-course">{student.course}</p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 85000,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    },
    {
      id: 2,
      name: "Keyboard",
      price: 3500,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    },
    {
      id: 3,
      name: "Mouse",
      price: 1500,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
    },
    {
      id: 4,
      name: "Monitor",
      price: 25000,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf",
    },
  ];

  return (
    <div className="product-container">
      <h1 className="product-heading">Product List</h1>
      <div className="product-list">
        {products.map((product) => {
          return (
            <div className="product-card" key={product.id}>
              <img
                className="product-image"
                src={product.image}
                alt={product.name}
              />

              <div className="product-info">
                <h2 className="product-name">{product.name}</h2>

                <p className="product-category">{product.category}</p>

                <p className="product-price">
                  Rs. {product.price.toLocaleString()}
                </p>

                <button className="cart-button">
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function App() {
  return (
    // <CourseList />
    // <StudentList />
    <ProductList />
  );
}

export default App;
